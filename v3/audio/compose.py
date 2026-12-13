"""Original cyclic scores for RDG Interactive's Transmute. No samples required.
Run python audio/compose.py with NumPy, SciPy and FFmpeg installed.
"""
from pathlib import Path
import subprocess
import numpy as np
from scipy.signal import butter, sosfilt

rate=44100
tau=2*np.pi
# Each bar supplies bass, four upper voices, and the melody in eighth notes.
scores={
'menu':(64,[
 (38,[50,57,60,65],[69,0,0,72,76,0,74,0]),
 (34,[50,53,57,62],[0,0,69,0,65,0,0,0]),
 (41,[48,53,57,64],[67,0,69,0,72,0,76,0]),
 (36,[48,55,62,64],[74,0,0,0,67,0,0,0]),
 (38,[50,53,57,64],[69,0,0,72,76,0,81,0]),
 (43,[50,55,58,65],[79,0,77,0,74,0,0,0]),
 (34,[50,53,57,62],[72,0,0,69,65,0,0,0]),
 (33,[52,57,59,64],[64,0,0,0,0,0,67,0])]),
'workshop':(80,[
 (36,[48,55,60,64],[67,0,72,76,0,0,74,0]),
 (40,[52,55,59,64],[71,0,0,0,67,0,0,0]),
 (41,[53,57,60,64],[69,0,72,0,76,0,79,0]),
 (43,[50,55,59,62],[74,0,0,71,0,67,0,0]),
 (33,[52,57,60,64],[72,0,71,0,69,0,64,0]),
 (38,[50,57,60,65],[65,0,0,69,0,74,0,0]),
 (41,[48,53,57,64],[76,0,0,72,69,0,0,0]),
 (43,[50,55,60,62],[67,0,0,0,0,62,64,0])]),
'foundry':(72,[
 (35,[47,54,59,62],[66,0,0,0,62,0,61,0]),
 (35,[47,54,57,62],[59,0,0,0,0,0,0,0]),
 (31,[47,50,54,59],[62,0,66,0,69,0,0,0]),
 (33,[45,52,57,61],[64,0,0,0,61,0,0,0]),
 (35,[47,54,59,62],[66,0,0,0,71,0,69,0]),
 (38,[50,54,57,64],[66,0,0,62,0,0,0,0]),
 (40,[47,52,55,62],[64,0,0,67,66,0,62,0]),
 (30,[42,49,54,61],[61,0,0,0,0,0,0,0])]),
'daily':(50,[
 (33,[52,57,60,67],[76,0,0,81,0,0,83,0]),
 (41,[53,60,64,69],[84,0,0,0,0,0,0,0]),
 (36,[48,55,62,64],[79,0,0,0,76,0,74,0]),
 (43,[50,55,59,62],[71,0,0,0,0,0,0,0]),
 (33,[52,57,60,67],[72,0,0,76,0,0,79,0]),
 (38,[53,57,60,64],[81,0,0,0,77,0,0,0]),
 (41,[53,60,64,69],[76,0,0,72,0,0,69,0]),
 (40,[52,55,59,64],[71,0,0,0,0,0,0,0])])}

def add(wave,beat,vol,pan):
    at=round((beat*unit+rng.uniform(-.009,.009))*rate)
    wave=wave*vol*rng.uniform(.91,1.06)
    wave[-220:]*=np.linspace(1,0,220)
    pos=(np.arange(len(wave))+at)%n
    for channel,gain in enumerate([1-pan,1+pan]):
        mix[channel,pos]+=wave*np.sqrt(gain)

def note(kind,key,beat,vol,pan=0):
    if not key:return
    f=440*2**((key-69)/12)
    duration,attack,decay,partials={
      'bow':(unit*11,.65,3,[(1,1),(1.004,.52),(2,.32),(3,.16),(4,.07),(5,.03)]),
      'key':(4,.004,.94,[(1,1),(1.002,.3),(2.001,.29),(3.004,.14),(4.02,.075),(6.03,.048)]),
      'bell':(6,.014,1.35,[(1,1),(2,.26),(2.76,.105),(4.08,.065)]),
      'pluck':(2,.006,.42,[(1,1),(2,.55),(3,.24),(4,.13),(6,.055)]),
      'iron':(2,.002,.45,[(1,1),(1.51,.32),(2.72,.21),(3.98,.14)])}[kind]
    t=np.arange(round(rate*duration))/rate
    phase=f*t*tau
    if kind=='bow':phase+=.09*np.sin(4.4*t*tau)
    wave=sum(a*np.sin(k*phase)*np.exp(-t*(1+.27*(k-1))/decay) for k,a in partials)
    wave*=1-np.exp(-t/attack)
    if kind=='bow':wave*=np.sin(np.pi*t/duration)**1.25
    add(wave,beat,vol,pan)

def percussion(at,deep):
    t=np.arange(int(rate*(.68 if deep else .09)))/rate
    if deep:wave=np.sin(tau*(67*t+2.4*(1-np.exp(-t*34))))*np.exp(-8*t)
    else:wave=(np.sin(1390*t*tau)+rng.normal(size=t.size)*.65)*np.exp(-115*t)
    add(wave,at,.21 if deep else .033,0 if deep else .42)

# Two new compositions per chapter alongside longer arrangements of the
# opening themes. Each eight-bar phrase gets a bridge and a varied reprise.
scores.update({
 'sundial':(72,[
  (38,[50,57,60,65],[74,0,69,65,0,69,0,0]),
  (43,[50,55,59,62],[67,0,71,0,74,0,0,0]),
  (36,[48,55,60,64],[76,0,0,74,72,0,67,0]),
  (33,[52,57,60,64],[69,0,0,0,0,0,64,0]),
  (41,[53,57,60,67],[65,0,67,69,0,72,0,0]),
  (40,[52,55,59,64],[71,0,67,64,0,0,0,0]),
  (38,[50,53,57,60],[62,0,65,69,0,72,0,0]),
  (43,[50,55,59,62],[71,0,0,0,67,0,0,0])]),
 'maple':(90,[
  (43,[50,55,59,62],[71,74,0,79,0,0,78,0]),
  (38,[50,54,57,64],[76,0,74,0,69,0,0,0]),
  (40,[52,55,59,62],[67,0,71,0,74,76,0,0]),
  (36,[48,55,60,64],[72,0,0,67,0,0,0,0]),
  (33,[52,57,60,64],[69,72,0,76,0,0,74,0]),
  (35,[50,54,59,62],[71,0,69,0,66,0,0,0]),
  (36,[52,55,60,64],[64,0,67,0,72,0,71,0]),
  (38,[50,54,57,62],[69,0,0,0,66,0,0,0])]),
 'anvil':(80,[
  (33,[45,52,57,60],[57,0,0,64,0,0,67,0]),
  (33,[45,52,55,59],[64,0,60,0,59,0,0,0]),
  (29,[48,53,57,60],[60,0,0,65,0,69,0,0]),
  (31,[47,50,55,62],[67,0,62,0,0,0,0,0]),
  (38,[50,53,57,60],[65,0,0,69,0,0,72,0]),
  (36,[48,52,55,60],[67,0,64,0,60,0,0,0]),
  (35,[47,50,53,57],[62,0,0,65,0,59,0,0]),
  (28,[47,52,56,59],[64,0,0,0,56,0,0,0])]),
 'embers':(64,[
  (40,[47,52,55,62],[71,0,0,0,67,0,0,0]),
  (36,[48,55,59,64],[64,0,67,0,72,0,71,0]),
  (31,[47,50,55,59],[67,0,0,0,62,0,0,0]),
  (38,[50,54,57,64],[66,0,0,69,0,64,0,0]),
  (33,[48,52,57,60],[72,0,0,76,0,0,74,0]),
  (40,[47,52,55,59],[71,0,67,0,0,0,0,0]),
  (36,[48,52,55,62],[64,0,67,0,62,0,60,0]),
  (35,[47,54,59,63],[59,0,0,0,63,0,0,0])])})

def arrange(bars):
    bridge=[]
    for i,k in enumerate([4,2,5,3,1,6,0,7]):
        root,c,_=bars[k]
        bridge.append((root,c,[0,c[2],0,c[1],0,0,c[3]+12 if i%2==0 else 0,0]))
    reprise=[]
    for i,(root,c,m) in enumerate(bars):
        phrase=m.copy()
        phrase[4:]=[c[2]+12,0,c[1]+12,0] if i%2==0 else [0,0,0,0]
        reprise.append((root,c,phrase))
    return bars+bridge+reprise

for idx,(name,(bpm,bars)) in enumerate(scores.items()):
    rng=np.random.default_rng(340+idx)
    if name not in ('menu','daily'):
        bars=arrange(bars)
        rate=32000
    else:
        rate=44100
    unit=30/bpm
    n=round(rate*unit*8*len(bars))
    mix=np.zeros((2,n))
    for i,(root,chord,melody) in enumerate(bars):
        b=8*i
        note('bow',root,b-1.4,.34 if name=='foundry' else .22)
        for j,key in enumerate(chord):
            note('bow',key,b-1+j*.12,.077,(j-1.5)*.34)
        for j,key in enumerate(melody):
            note('bell' if name in ('daily','embers') else 'key',key,b+j,.129 if name=='foundry' else .164,.12)
        if i>=16:
            note('bell',chord[1]+12,b+3,.044,.46)
        if name=='sundial':
            for j,k in enumerate([0,2,1,3]):
                note('key',chord[k],b+2*j,.11,-.36)
            note('bell',chord[3]+12,b+5,.04,.38)
        elif name=='maple':
            for j,k in zip([0,1,3,4,6],[0,1,3,2,1]):
                note('pluck',chord[k],b+j,.18,-.38)
            percussion(b+2,False)
            percussion(b+6,False)
        elif name=='anvil':
            for j in [0,3,6]:percussion(b+j,True)
            for j in [1,4,7]:note('iron',chord[0]+12,b+j,.055,.35)
            note('bow',root+12,b,.19,-.43)
        elif name=='embers':
            note('bow',chord[1],b-.6,.19,-.28)
            note('iron',chord[3],b+2,.065,.31)
            if i%2==0:percussion(b,True)
        elif name=='workshop':
            for j,k in enumerate([0,1,3,2,0,2,1,3]):
                note('pluck',chord[k],b+j,.16 if j%4==0 else .09,-.3)
            for j in [0,2,4,6]:percussion(b+j,False)
        elif name=='foundry':
            for j in [0,5]:percussion(b+j,True)
            for j in [0,3,4,6]:note('pluck',root+12,b+j,.18,-.22)
            note('iron',chord[1]+12,b+3,.066,.36)
            percussion(b+7,False)
        elif name=='daily':
            for j,k in enumerate([0,2,3,1]):note('bell',chord[k],b+2*j,.078,-.46)
        else:
            for j,k in enumerate([0,1,2,3]):note('key',chord[k],b+j*.72,.13,-.32)
            if i%2==1:note('bell',chord[2]+24,b+3,.046,.44)
    # Circular convolution carries the room's decay through the loop boundary.
    for channel in range(2):
        t=np.arange(3*rate)/rate
        impulse=rng.normal(size=t.size)*np.exp(-2*t)*(t>.036)
        impulse=sosfilt(butter(2,4400,fs=rate,output='sos'),impulse)
        impulse/=np.linalg.norm(impulse)
        mix[channel]+=.26*np.fft.irfft(np.fft.rfft(mix[channel])*np.fft.rfft(impulse,n),n)
    mix*=min(.62/abs(mix).max(),.094/np.sqrt(np.mean(mix**2)))
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(rate),'-ac','2','-i','-',
      '-b:a','112k',str(Path(__file__).with_name(name+'.mp3'))],input=mix.T.astype('<f4').tobytes(),check=True)
    print(name,n/rate)
