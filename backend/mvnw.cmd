@REM ----------------------------------------------------------------------------
@REM Maven Start Up Batch script
@REM ----------------------------------------------------------------------------
@echo off

set MAVEN_OPTS=-Xmx512m

set WRAPPER_JAR="%~dp0.mvn\wrapper\maven-wrapper.jar"
set WRAPPER_LAUNCHER=org.apache.maven.wrapper.MavenWrapperMain

if not exist %WRAPPER_JAR% (
    echo Maven wrapper jar not found. Please run: mvn wrapper:wrapper
    exit /b 1
)

"%JAVA_HOME%\bin\java.exe" -jar %WRAPPER_JAR% %*
if "%JAVA_HOME%" == "" (
    java -jar %WRAPPER_JAR% %*
)
