# BatteryHub (Edición en Español)

*Monitor nativo de batería para dispositivos inalámbricos en la barra de tareas de Windows.*

[![Repositorio en GitHub](https://img.shields.io/badge/GitHub-Ruiz--RS-9333EA?logo=github&logoColor=white)](https://github.com/Ruiz-RS/Wireless-Device-Battery-Monitor)
[![Idioma](https://img.shields.io/badge/Idioma-100%25%20Espa%C3%B1ol-3B82F6)](#localizaci%C3%B3n-100-en-espa%C3%B1ol)

Consulta en tiempo real el nivel de batería de tu ratón, auriculares, teclado y mando inalámbrico directamente en la barra de tareas de Windows, sin software pesado de fabricantes ni servicios en segundo plano.

![BatteryHub en la barra de tareas](docs/screenshot.png)

## Características principales

- **Ultraligero**: aplicación nativa en C++17 / Win32 de ~350 KB en disco y ~2 MB de RAM, sin runtimes externos ni servicios en segundo plano.
- **Compatible con más de 15 marcas**: Logitech, Razer, SteelSeries, Corsair, HyperX, Glorious, Jabra, JBL, mandos PlayStation y Xbox, Samsung Galaxy Buds, Apple AirPods, dispositivos Bluetooth estándar y auriculares compatibles con [HeadsetControl](https://github.com/Sapd/HeadsetControl).
- **100% en español**: traducción completa de todas las cadenas de interfaz (`359/359` claves en [`lang/es.txt`](lang/es.txt)), menús, alertas, panel de dispositivos, atajos de teclado y mezclador de volumen.
- **Alertas inteligentes**: umbral configurable por dispositivo (5%–40%), avisos críticos al 10% y 5%, notificación de carga completa y recordatorio para cuidar la vida útil de la batería.
- **Historial y panel de dispositivos**: gráficas locales de las últimas 24 horas, 7 días y 30 días, estimación conservadora de autonomía restante y registro de sesiones de carga (100% local en `%LOCALAPPDATA%\WirelessBattery\battery_history.tsv`).
- **Mezclador de volumen y En reproducción**: control de volumen por aplicación desde la bandeja, atajos globales para silenciar micrófono/auriculares y mini reproductor multimedia integrado en la barra de tareas.
- **Landing page moderna en `web/`**: sitio web construido con **Next.js (App Router)** y **Tailwind CSS** en español con estética futurista oscura.

## Localización 100% en español

El archivo [`lang/es.txt`](lang/es.txt) contiene la traducción completa de todas las frases de [`lang/_template.txt`](lang/_template.txt). Puedes verificar la cobertura y la integridad de los marcadores en cualquier momento con:

```bash
python scripts/verify-es-lang.py
```

## Compilación desde el código fuente

### Windows (MSVC)

Requiere Visual Studio 2019 o superior (o Build Tools) con las herramientas de C++ x64:

```bat
build-msvc.bat
```

### Windows (MinGW-w64)

```bat
build.bat
```

### Landing Page (`web/`)

```bash
cd web
npm install
npm run build
```

## Opciones de línea de comandos

- `--list`: muestra los dispositivos detectados y su nivel de batería.
- `--json`: imprime los dispositivos y niveles en formato JSON.
- `--dump`: genera un volcado completo de interfaces HID para diagnosticar dispositivos nuevos.
- `--events`: muestra eventos en tiempo real de receptores inalámbricos durante 60 segundos.
- `--demo`: ejecuta la aplicación con dispositivos de demostración.
- `--quit`: cierra la instancia en ejecución.

## Privacidad y licencia

Toda la información de batería, historial y alias de dispositivos se almacena únicamente de forma local en tu equipo. Consulta [`PRIVACY.md`](PRIVACY.md) y [`LICENSE`](LICENSE) para más detalles.
