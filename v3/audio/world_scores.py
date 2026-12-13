"""Transmute 4.4 | nine cyclic miniature scores. Run from v3 with Python, numpy, scipy and ffmpeg."""
from pathlib import Path
from functools import lru_cache
import subprocess
import numpy as np
from scipy.signal import butter,sosfilt

RATE=44100
# Eight bars per phrase, three variations. Scale-degree figures are relative
# to the tonic. A dot sustains the space between attacks.
SCORES=[
 # Aqueduct: compound meter, paired harp and breathy flute
 ('cistern',62,72,'dorian','14651345','5..6.8 9..8.. 6.5.32 3..... 2.3.56 8..5.. 4.32.1 2.....'),
 ('lotus',65,80,'major','16425145','3.5..8 7..65. 6.4.31 2..... 2..357 8..9.. 6..45. 2.....'),
 ('rain',60,64,'minor','61473541','8..75. 3..2.. 4.68.9 7..... 5.3.21 2..4.. 6.54.2 3.....'),
 # Clocktower: articulated triple meter, escapement ostinato
 ('ratchet',57,48,'minor','14627551','1.35.8 6.4.2. 3..4.6 2..... 7.57.9 8.5.3. 2..35. 1.....'),
 ('orrery',62,54,'dorian','16714521','5..2.3 6.5.3. 2.45.7 8..... 6.87.6 5..32. 4.3.2. 1.....'),
 ('meridian',59,60,'minor','16374571','3.58.7 6..3.. 5.3.2. 4..... 6.4.32 5..7.. 9.7.54 3.....'),
 # Vault: slow four, bowed fifths, glass and low resonant drums
 ('onyx',58,84,'minor','16413751','1...5.3. 6....5.. 4.6.8... 5....... 3...7.9. 8...7... 5.4.2... 1.......'),
 ('aurum',63,80,'phrygian','12164521','5..6.5.. 4.2..... 3...5.8. 9....... 8...6.4. 5..3.... 2...4.2. 1.......'),
 ('aether',60,96,'dorian','14716351','8...5..3 4..6.8.. 9...7.5. 3....... 6..8.9.. 7...5... 2..3.5.. 8.......')
]
SCALES={'major':[0,2,4,5,7,9,11],'minor':[0,2,3,5,7,8,10],
        'dorian':[0,2,3,5,7,9,10],'phrygian':[0,1,3,5,7,8,10]}

@lru_cache(None)
def instrument(kind,midi):
    # Partial ratios, amplitude, decay time. No third-party samples.
    freq=440*2**((midi-69)/12)
    attack,life,partials={
     'harp':(.009,2.6,[(1,1,.73),(2,.36,.32),(3.003,.15,.16),(5,.045,.09)]),
     'flute':(.12,1.75,[(1,1,1.1),(2,.15,.66),(3,.09,.45)]),
     'wood':(.005,.64,[(1,1,.19),(2.93,.19,.06),(4.1,.09,.042)]),
     'box':(.009,2.25,[(1,1,.59),(2.004,.29,.28),(3.94,.11,.18),(6.3,.024,.11)]),
     'crystal':(.035,4.8,[(1,1,1.32),(2.002,.24,1.01),(3.01,.12,.59),(5.03,.065,.35)]),
     'viola':(.45,3.9,[(1,1,2.6),(1.004,.48,2.2),(2,.22,1.8),(3,.11,1.4)]),
     'bass':(.048,2.8,[(1,1,1.06),(2,.44,.83),(3,.16,.38)]),
     'drum':(.006,1.3,[(1,1,.27),(2.12,.18,.13)])}[kind]
    t=np.arange(round(RATE*life))/RATE
    phase=t.copy()
    if kind=='flute':phase+=.000129*np.sin(29*t)*np.minimum(1,t*2)
    if kind=='drum':phase+=.021*(1-np.exp(-47*t))
    a=sum(v*np.sin(2*np.pi*freq*r*phase)*np.exp(-t/d) for r,v,d in partials)
    a*=np.minimum(t/attack,1)*np.minimum((life-t)/(.75 if kind in ('flute','viola') else .12),1)
    return a.astype('f')

def render(index,score):
    name,key,length,scale,chords,phrase=score
    scene=index//3
    bars=phrase.split()
    steps=len(bars[0])
    assert len(bars)==8 and all(len(b)==steps for b in bars)
    unit=length/(24*steps)
    wave=np.zeros((length*RATE,2),dtype='f')
    def note(beat,degree,kind,gain,pan=0):
        octaves,n=divmod(degree-1,7)
        a=instrument(kind,key+12*octaves+SCALES[scale][n])
        start=round(beat*unit*RATE)%len(wave)
        m=min(len(a),len(wave)-start)
        for ch,vol in enumerate((gain*(1-pan),gain*(1+pan))):
            wave[start:start+m,ch]+=a[:m]*vol
            if m<len(a):wave[:len(a)-m,ch]+=a[m:]*vol
    for bar in range(24):
        section,j=divmod(bar,8)
        root=int(chords[j]);base=bar*steps
        # A thinning final cadence gives the opening phrase room to return.
        rest=j==7 and section==2
        note(base,root-14 if root>=4 else root-7,'bass',.31)
        if scene==2 and j%2==0:note(base,1-14,'drum',.22)
        if scene==1 and not rest:note(base+3,root-3,'wood',.18,.14)
        for k in [0,2,4]:
            degree=root+k
            if degree>7:degree-=7
            note(base-.12+k*.025,degree-7,'viola',(.066,.048,.093)[scene],(k-2)*.16)
        pattern=([0,4,7,9,7,4],[0,4,2,7,4,2],[0,4,7,2])[scene]
        if index%3==1:pattern=pattern[:1]+pattern[1:][::-1]
        for k,offset in enumerate(pattern):
            if rest and k>0 or (section==0 and j<2 and k%2):continue
            when=base+k*steps/len(pattern)
            note(when,root+offset-7,('harp','wood','harp')[scene],.145 if k%3 else .19,(-1)**k*.26)
        for k,tone in enumerate(bars[j]):
            if tone=='.':continue
            degree=int(tone)
            if section==1 and j<6:
                degree+=2 if degree<7 else -2
            lead=(('flute','box','crystal'),('harp','harp','flute'),('flute','box','crystal'))[section][scene]
            note(base+k,degree,lead,.175 if lead=='flute' else .225,.095)
            if scene==1 and k%2==0:
                note(base+k+.015,degree+7,'box',.078,-.2)
            if scene==2 and k==0:
                note(base+1.5,degree+7,'crystal',.064,.42)
                note(base+3,degree+7,'crystal',.027,-.5)
            if section==2 and k==0 and j!=7:
                note(base+k+.06,degree-7,'harp',.16,-.15)
        if section==1 and j%2 and j!=7:
            for k,d in enumerate([4,2,0]):
                note(base+steps-3+k,root+d,'box' if scene==1 else 'harp',.105,-.28)
    # Wrapped stereo reflections, including tails across the loop boundary.
    filtered=sosfilt(butter(2,3800,fs=RATE,output='sos'),np.tile(wave,(2,1)),axis=0)[len(wave):]
    for i,delay in enumerate([.037,.059,.103,.157,unit*1.5,unit*3,unit*4.5,unit*6]):
        wave+=np.roll(filtered[:,::(-1 if i%2 else 1)],round(delay*RATE),axis=0)*(.12,.088,.16)[scene]*.86**i
    wave=.78*np.tanh(wave*(.155/np.std(wave)))
    out=Path(__file__).parent/(name+'.mp3')
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(RATE),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','112k',str(out)],input=wave.astype('<f4').tobytes(),check=True)
    print(name,length,round(20*np.log10(np.std(wave)),2),flush=True)
    instrument.cache_clear()
if __name__=='__main__':
    for i,row in enumerate(SCORES):render(i,row)
