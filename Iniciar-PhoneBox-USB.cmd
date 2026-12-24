@echo off
setlocal
set PYTHONUTF8=1
python -B "%~dp0tools\phonebox-usb.py" %*
if errorlevel 1 pause
