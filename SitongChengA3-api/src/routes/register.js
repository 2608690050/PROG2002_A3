// routes/register.js
import { Router } from "express";
import pool from "../event_db.js";

const router = Router();

/**
 * 🧾 获取所有注册（可选：仅供管理员查看）
 */
router.get("/", async (_req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT r.id, r.full_name, r.email, r.phone, r.num_tickets, r.registration_date,
             e.name AS event_name, e.event_date
      FROM registrations r
      LEFT JOIN events e ON r.event_id = e.id
      ORDER BY r.registration_date DESC
    `);
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error("Error fetching registrations:", err);
    res.status(500).json({ success: false, message: err.message });
  }
});

/**
 * 🎟️ 获取某个活动的注册记录
 */
router.get("/event/:eventId", async (req, res) => {
  try {
    const eventId = Number(req.params.eventId);
    const [rows] = await pool.query(
      `
      SELECT id, full_name, email, phone, num_tickets, registration_date
      FROM registrations
      WHERE event_id = ?
      ORDER BY registration_date DESC
    `,
      [eventId]
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

/**
 * 📝 创建新的注册记录
 */
router.post("/", async (req, res) => {
  const { event_id, full_name, email, phone, num_tickets } = req.body;
  if (!event_id || !full_name || !email || !num_tickets)
    return res.status(400).json({ success: false, message: "Missing fields" });

  try {
    // 查询活动票价
    const [[event]] = await pool.query(
      "SELECT ticket_price FROM events WHERE id = ?",
      [event_id]
    );
    if (!event)
      return res.status(404).json({ success: false, message: "Event not found" });

    const total = event.ticket_price * num_tickets;

    // 插入注册数据
    await pool.query(
      `
      INSERT INTO registrations (event_id, full_name, email, phone, num_tickets, total_amount)
      VALUES (?, ?, ?, ?, ?, ?)
    `,
      [event_id, full_name, email, phone || "", num_tickets, total]
    );

    res.json({ success: true, message: "Registration successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

/**
 * 🗑️ 删除注册记录（可选：管理员用）
 */
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query(`DELETE FROM registrations WHERE id = ?`, [id]);
    res.json({ success: true, message: "Registration deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;


