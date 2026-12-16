# More details can be found in TechToTinker.blogspot.com 
# George Bantique | tech.to.tinker@gmail.com

from machine import Pin, I2C
import ssd1306
import freesans20
from writer_minimal import Writer
from time import sleep_ms
# Set up I2C for OLED display
i2c = I2C(0, scl=Pin(9), sda=Pin(8), freq=400000)  # Adjust pins if needed

# Initialize OLED display (128x64 resolution)
oled = ssd1306.SSD1306_I2C(128, 64, i2c)

font_writer = Writer(oled, freesans20)


# rtc.datetime((YYYY, MM, DD, WD, HH, MM, SS, MS)) 
# WD 1 = Monday 
# WD 7 = Sunday 


while True: 
    oled.fill(0) 
    oled.text('** AIPL **', 10, 0) 
    # Display the date
    font_writer.set_textpos(20, 15)
    font_writer.printstring('Logic' )
    
    # Display the time
    font_writer.set_textpos(40, 40)
    font_writer.printstring('BOT')
    
    oled.show() 
    sleep_ms(500) 
    

