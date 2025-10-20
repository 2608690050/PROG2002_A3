@echo off
echo ========================================
echo    慈善活动管理后台启动器
echo ========================================
echo.
echo 选择启动方式:
echo 1. 打开原版管理后台 (index.html)
echo 2. 打开新版本管理后台 (admin.html) - 推荐
echo 3. 退出
echo.
set /p choice="请输入选择 (1-3): "

if "%choice%"=="1" (
    echo.
    echo 正在打开原版管理后台...
    start "" "index.html"
    echo.
    echo ✅ 原版管理后台已启动！
    echo.
    echo 📝 注意事项:
    echo - 确保API服务器在 http://localhost:3000 运行
    echo - 如果出现Referrer Policy错误，请使用新版本
    echo - 或清除浏览器缓存后重试
) else if "%choice%"=="2" (
    echo.
    echo 正在打开新版本管理后台...
    start "" "admin.html"
    echo.
    echo ✅ 新版本管理后台已启动！
    echo.
    echo 📝 新版本特点:
    echo - 完全内联的AngularJS应用
    echo - 无外部模板文件依赖
    echo - 解决Referrer Policy错误
    echo - 中文化界面
    echo - 完整的CRUD功能
) else if "%choice%"=="3" (
    echo 退出...
    exit /b 0
) else (
    echo 无效选择，请重新运行脚本
)

echo.
pause
