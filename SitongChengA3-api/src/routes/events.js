import { Router } from "express";
import pool from "../event_db.js";

const router = Router();

/**
 * 🏠 获取首页活动（仅 active 状态）
 */
router.get("/home", async (_req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT e.id, e.name, e.short_description, e.event_date, e.event_time, e.location,
             e.city, e.state, e.postcode, e.image_url, e.ticket_price, e.goal_amount, e.raised_amount,
             c.name AS category
      FROM events e
      LEFT JOIN categories c ON e.category_id = c.id
      WHERE e.status = 'active'
      ORDER BY e.event_date ASC, e.event_time ASC
    `);
    res.json({ success: true, data: rows });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

/**
 * 📋 查询活动列表（带筛选）
 */
router.get("/", async (req, res) => {
  try {
    const { q, location, category_id, date_from, date_to, status } = req.query;
    const where = [];
    const args = [];

    // 状态过滤
    if (status) {
      if (status === "active") where.push("e.status = 'active'");
      else if (status === "suspended") where.push("e.status = 'suspended'");
      else if (status === "past") where.push("e.event_date < CURDATE()");
    } else {
      where.push("e.status = 'active'");
    }

    // 模糊搜索
    if (q) {
      where.push(
        "(e.name LIKE ? OR e.short_description LIKE ? OR e.full_description LIKE ?)"
      );
      const like = `%${q}%`;
      args.push(like, like, like);
    }

    // 地点搜索
    if (location) {
      where.push(
        "(e.location LIKE ? OR e.city LIKE ? OR e.state LIKE ? OR e.postcode LIKE ?)"
      );
      const s = `%${location}%`;
      args.push(s, s, s, s);
    }

    // 分类筛选
    if (category_id) {
      where.push("e.category_id = ?");
      args.push(Number(category_id));
    }

    // 日期范围
    if (date_from) {
      where.push("e.event_date >= ?");
      args.push(date_from);
    }
    if (date_to) {
      where.push("e.event_date <= ?");
      args.push(date_to);
    }

    const sql = `
      SELECT e.id, e.name, e.short_description, e.event_date, e.event_time, e.location,
             e.city, e.state, e.postcode, e.image_url, e.ticket_price, e.goal_amount, e.raised_amount,
             c.name AS category
      FROM events e
      LEFT JOIN categories c ON e.category_id = c.id
      ${where.length ? "WHERE " + where.join(" AND ") : ""}
      ORDER BY e.event_date ASC, e.event_time ASC
      LIMIT 200
    `;
    const [rows] = await pool.query(sql, args);
    res.json({ success: true, data: rows });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

/**
 * 🎟️ 获取单个活动 + 注册信息
 */
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [rows] = await pool.query(
      `
      SELECT e.*, c.name AS category, o.name AS organisation, o.website AS organisation_website
      FROM events e
      LEFT JOIN categories c ON e.category_id = c.id
      LEFT JOIN organisations o ON e.organisation_id = o.id
      WHERE e.id = ?
      LIMIT 1
    `,
      [id]
    );
    if (!rows.length)
      return res
        .status(404)
        .json({ success: false, message: "Event not found" });

    // 获取该活动的注册列表
    const [registrations] = await pool.query(
      `
      SELECT id, full_name, email, phone, num_tickets, registration_date
      FROM registrations
      WHERE event_id = ?
      ORDER BY registration_date DESC
    `,
      [id]
    );

    res.json({ success: true, data: { ...rows[0], registrations } });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

/**
 * 🧾 新增注册 (用户注册页面调用)
 */
router.post("/:id/register", async (req, res) => {
  const { id } = req.params;
  const { full_name, email, phone, num_tickets } = req.body;

  if (!full_name || !email || !num_tickets)
    return res
      .status(400)
      .json({ success: false, message: "Missing required fields" });

  try {
    await pool.query(
      `
      INSERT INTO registrations (event_id, full_name, email, phone, num_tickets)
      VALUES (?, ?, ?, ?, ?)
    `,
      [id, full_name, email, phone || "", num_tickets]
    );
    res.json({ success: true, message: "Registration successful" });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

/**
 * 🛠️ Admin: 新增活动
 */
router.post("/", async (req, res) => {
  const data = req.body;
  try {
    const [result] = await pool.query(
      `
      INSERT INTO events (name, short_description, full_description, event_date, event_time,
                          location, address, city, state, postcode,
                          category_id, organisation_id, ticket_price, goal_amount, raised_amount,
                          image_url, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
      [
        data.name,
        data.short_description,
        data.full_description,
        data.event_date,
        data.event_time,
        data.location,
        data.address,
        data.city,
        data.state,
        data.postcode,
        data.category_id,
        data.organisation_id,
        data.ticket_price || 0,
        data.goal_amount || 0,
        data.raised_amount || 0,
        data.image_url || null,
        data.status || "active",
      ]
    );
    res.json({ success: true, id: result.insertId });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

/**
 * ✏️ Admin: 更新活动
 */
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const data = req.body;
  try {
    await pool.query(
      `
      UPDATE events
      SET name=?, short_description=?, full_description=?, event_date=?, event_time=?,
          location=?, address=?, city=?, state=?, postcode=?,
          category_id=?, organisation_id=?, ticket_price=?, goal_amount=?, raised_amount=?,
          image_url=?, status=?, updated_at=NOW()
      WHERE id=?
    `,
      [
        data.name,
        data.short_description,
        data.full_description,
        data.event_date,
        data.event_time,
        data.location,
        data.address,
        data.city,
        data.state,
        data.postcode,
        data.category_id,
        data.organisation_id,
        data.ticket_price || 0,
        data.goal_amount || 0,
        data.raised_amount || 0,
        data.image_url || null,
        data.status || "active",
        id,
      ]
    );
    res.json({ success: true, message: "Event updated" });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

/**
 * 🗑️ Admin: 删除活动（若有注册则阻止）
 */
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const [[check]] = await pool.query(
      `SELECT COUNT(*) AS count FROM registrations WHERE event_id = ?`,
      [id]
    );
    if (check.count > 0) {
      return res.status(400).json({
        success: false,
        message: "Cannot delete event with existing registrations",
      });
    }

    await pool.query(`DELETE FROM events WHERE id = ?`, [id]);
    res.json({ success: true, message: "Event deleted" });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

export default router;


