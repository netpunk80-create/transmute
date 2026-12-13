from PIL import Image, ImageDraw, ImageFilter
import numpy as np
from scipy.ndimage import zoom,map_coordinates
np.random.seed(19)
def noise(h,w):
 return zoom(np.random.randn(h,w).astype('f'),(H/h,W/w),order=1)
def save(a,n):
 Image.fromarray(np.clip(a,0,255).astype('uint8')).save(n+'.webp',quality=95)
W,H=1536,2048
y,x=np.mgrid[0:H,0:W].astype('f')/128
grain=y*128+noise(10,5)*10+noise(32,12)*1.6
for X,Y in [(4,4),(9,12),(11,3),(1,13),(3,8)]:
 d=((x-X)**2*.4+(y-Y)**2*6)
 grain+=16*(y-Y)*np.exp(-d)
def streak(f,n):
 return map_coordinates(noise(f,n),[grain,x*128],mode='reflect',order=1)
v=streak(1850,27)*.094+streak(700,11)*.065+streak(260,6)*.065+noise(H,W)*.042+noise(18,9)*.045
v-=np.maximum(0,np.cos(grain*.36+noise(80,10)*2)-.84)*.76
light=1.04-.15*((x-5)**2/36+(y-6)**2/80)+.075*np.sin(x*1.8-y*.65)
edge=np.minimum.reduce([x,12-x,y,16-y])
light*=1-.5*np.exp(-edge*6)
save(np.stack([(light+v*.75)*225,(light+v)*149,(light+v*1.3)*75],2),'oak')
save(np.stack([(1+v)*116,(1+v*1.35)*57,(1+v*1.6)*29],2),'walnut')
W=1024;H=512
y,x=np.mgrid[0:H,0:W]
env=np.zeros((H,W,3))+[35,29,23]
env[y>258]=[165,98,43]
env[(y>249)&(y<275)]=[20,12,9]
for i in range(0,W,48):env[90:246,i:i+7]=[100,63,30]
for i in [85,320,655,880]:
 for j in range(3):
  for k in range(2):
   env[100+60*k:155+60*k,i+j*35:i+j*35+31]=[229,244,255]
env[:85]=[109,102,91]
save(env,'studio')
