import os

def set_dark_mode():
    os.system("gsettings set org.gnome.desktop.interface color-scheme 'prefer-dark'")

def set_light_mode():
    os.system("gsettings set org.gnome.desktop.interface color-scheme 'default'")

def increase_text():
    os.system("gsettings set org.gnome.desktop.interface text-scaling-factor 1.5")

def reset_text():
    os.system("gsettings set org.gnome.desktop.interface text-scaling-factor 1.0")

def reduce_brightness():
    os.system("brightnessctl set 50%")

def normal_brightness():
    os.system("brightnessctl set 100%")
