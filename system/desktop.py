import subprocess

def set_dark_mode():
    subprocess.run([
        "gsettings", "set",
        "org.gnome.desktop.interface",
        "color-scheme", "prefer-dark"
    ])

def set_light_mode():
    subprocess.run([
        "gsettings", "set",
        "org.gnome.desktop.interface",
        "color-scheme", "default"
    ])
