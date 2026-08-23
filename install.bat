@echo off
rem ============================================================
rem  Hermes 风格包 · 一键安装脚本（Windows cmd 版）
rem  双击运行，或:  install.bat
rem ============================================================
setlocal enabledelayedexpansion

if "%HERMES_HOME%"=="" set "HERMES_HOME=%LOCALAPPDATA%\hermes"
if not exist "%HERMES_HOME%" (
  echo [错误] 找不到 Hermes 主目录: %HERMES_HOME%
  echo 请先设置环境变量 HERMES_HOME 再运行本脚本。
  pause
  exit /b 1
)

set "PLUG=%~dp0desktop-plugins"
mkdir "%HERMES_HOME%\desktop-plugins\chat-bubbles" 2>nul
mkdir "%HERMES_HOME%\desktop-plugins\image-panel" 2>nul

copy /Y "%PLUG%\chat-bubbles\plugin.js"   "%HERMES_HOME%\desktop-plugins\chat-bubbles\plugin.js"   >nul
copy /Y "%PLUG%\image-panel\panel.png"    "%HERMES_HOME%\desktop-plugins\image-panel\panel.png"    >nul

rem 渲染 PANEL_PATH：__PANEL_PATH__ -> 双重转义的真实绝对路径（JS 源码中每个 \ 写成 \\）
python -c "import io,os; h=r'%HERMES_HOME%'; p=os.path.join(h,'desktop-plugins','image-panel','panel.png').replace(chr(92),chr(92)+chr(92)); s=io.open(r'%PLUG%\image-panel\plugin.template.js',encoding='utf-8').read().replace('__PANEL_PATH__',p); io.open(os.path.join(h,'desktop-plugins','image-panel','plugin.js'),'w',encoding='utf-8',newline='').write(s)" 2>nul
if errorlevel 1 (
  echo [警告] Python 不可用，plugin.js 的图片路径可能未替换，请手动编辑。
)

echo [完成] 已安装到 %HERMES_HOME%\desktop-plugins
echo [生效] 按 Ctrl+K 搜索 Reload desktop plugins 回车；或重启 Hermes。
pause