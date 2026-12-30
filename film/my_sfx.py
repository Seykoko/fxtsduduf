import sys
sys.path.insert(0, 'tools')
from sfx import *

start('public/vo.wav')
place(0, 20.2, 'wind_2', -29, 'Night wind')
place(3.1, 6.1, 'crickets_2', -28, 'Night insects')
place(6.1, 9.1, 'chirping_birds_2', -27, 'Jungle birds')
place(9.1, 11.9, 'sea_waves_2', -25, 'Sea beside the house')
place(20.2, 30.4, 'wind_3', -28, 'Cold night wind')
hit(0.72, 'bass-rumble-long', -10, 'The house begins to move', lo=35, hi=180, fo=1.2)
hit(3.45, 'bass-rumble-medium', -12, 'Floor rumble', lo=35, hi=220, fo=.8)
hit(6.25, 'impact-medium-firm', -15, 'The house lands', hi=1800, fo=.35)
knock([20.83, 21.23, 21.68], 'Three knocks', kind='door', g=-5)
silence(25.75, 26.4)
finish(title='The House That Moves Every Night')
