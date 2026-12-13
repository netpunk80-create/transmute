"""Generate seamless spherical maps for the cork and ember marbles."""
import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates
from scipy.spatial import cKDTree

rng = np.random.default_rng(32)
latitude, longitude = np.mgrid[0:np.pi:256j, 0:2*np.pi:512j]
sphere = np.stack([np.sin(latitude)*np.cos(longitude),
                   np.sin(latitude)*np.sin(longitude), np.cos(latitude)], axis=-1)

def grain(scale):
    grid = rng.normal(size=(64,64,64))
    return map_coordinates(grid, (sphere*scale+32).transpose(2,0,1),
                           order=1, mode='grid-wrap')

def paint(name, field, palette):
    keys, colors = zip(*palette)
    rgb = np.stack([np.interp(field,keys,c) for c in zip(*colors)], axis=-1)
    Image.fromarray(rgb.astype('uint8')).save(name+'.webp', quality=96)

# Uneven fragments separated by a network of incandescent fissures.
sites = rng.normal(size=(52,3))
sites /= np.linalg.norm(sites,axis=1)[:,None]
warp = np.stack([grain(6)*.045+grain(23)*.019 for _ in range(3)],axis=-1)
near = cKDTree(sites).query(sphere+warp,k=2)[0]
edge = near[:,:,1]-near[:,:,0]
heat = np.exp(-edge*15) + grain(8)*.064 + grain(46)*.046
paint('ember',heat,[
    (-.1,(15,8,13)),(.09,(53,24,20)),(.24,(151,32,3)),
    (.45,(255,77,0)),(.7,(255,177,17)),(.92,(255,249,166))])

# Warm cork flecks and recessed lenticels at several spatial scales.
tone = .66+grain(5)*.16+grain(18)*.14+grain(65)*.12
pores = grain(12)+grain(38)*.42
tone -= np.clip((pores-.59)*1.45,0,.65)
paint('cork',tone,[
    (0,(60,27,12)),(.34,(150,78,32)),(.62,(213,149,83)),
    (.8,(243,198,135)),(1,(255,233,186))])
