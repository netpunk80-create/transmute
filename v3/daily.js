// All players use the same UTC calendar. Rooms meet at the two central passages.
const Daily = (() => {
  const dayMs=86400000;
  const today=()=>Math.floor(Date.now()/dayMs);
  const date=day=>new Date(day*dayMs).toISOString().slice(0,10);
  const entrances=[
    ['Solar', 'Burn the timber', 20, [
      'S....#....*.',
      '..e..W......',
      '.....#.O....',
      '##W######W##',
      '.....O......',
      '.*......O...',
      '...#.....#..']],
    ['Tidal', 'Float across with cork', 18, [
      '..........S.',
      '.*.#....c...',
      '~~~>>>~~~~~~',
      '~~~>>>~~~~~~',
      '...###....*.',
      '.O......#...',
      '....O.......']],
    ['Prism', 'Take glass over the cracks', 24, [
      'S..#.....*..',
      '.g.#..O.....',
      '...#....#...',
      'xxxxxxxxxxxx',
      '..*.....O...',
      '....#.......',
      '....#..#....']],
    ['Iron', 'Press the plate with steel', 22, [
      '.*....#....S',
      '...P..#.....',
      '.O....#..*..',
      '............',
      '###D########',
      '......O.....',
      '..#......#..']],
    ['Lunar', 'Thread the twin passages', 19, [
      '.....S......',
      '.....#...*..',
      '##..###...##',
      '..O..#...O..',
      '.*...#......',
      '...O...O....',
      '##.......###']],
    ['Cinder', 'Burn through, then float', 25, [
      'S.e.W...*...',
      '....#.....c.',
      '##W##...O...',
      '~~~~~~~~~~~~',
      '~~~<<<~~~~~~',
      '.*...O......',
      '.......#....']],
    ['Twilight', 'Cross the tide, then find fire', 26, [
      'S.c.~~~~.*..',
      '....~~~~..e.',
      '..O.~~~~....',
      '#########W##',
      '....#.......',
      '.*..W...O...',
      '....#.......']],
    ['Astral', 'Brake before turning on glass', 23, [
      '....*...#..S',
      '...O....#.g.',
      '....#...#...',
      '....#..xxxxx',
      '##.##.......',
      '...*..O.....',
      '....#.......']]
  ];
  const exits=[
    ['Harbour','ride the current', 18, [
      '..c......#..',
      '......O..#..',
      '~~~~~~<<<~~~',
      '~~~~~~<<<~~~',
      '..*..#......',
      '...O.#..O...',
      '...........G']],
    ['Kiln','burn a path to the ring', 20, [
      '.....#..e...',
      '...O.#......',
      '##W######W##',
      '.....#......',
      '.G...W...*..',
      '.....#..O...',
      '.....#......']],
    ['Vault','use steel on the plate', 21, [
      '..P......s..',
      '....O.......',
      '##..####..##',
      '.....*......',
      '#########D##',
      '......O.....',
      'G...........']],
    ['Crown','ease glass through the gap', 23, [
      '.g......#...',
      '....O...#.*.',
      'xxxxxxxxxxxx',
      '####..###.##',
      '........O...',
      '.O.....#....',
      '.......#...G']],
    ['Clock','wait for the gate to retract', 21, [
      '......#.....',
      '.O....#...*.',
      '............',
      '##T#########',
      '.....#......',
      '...O.#...G..',
      '............']],
    ['Delta','float down the channel', 19, [
      '.....#...c..',
      '.....#......',
      '~~~>>>~~~~~~',
      '..#~~~###~~~',
      '.*#~~~#..~~~',
      '..#~~~#..~~~',
      '...........G']],
    ['Beacon','burn the fence, then take glass', 26, [
      '...e........',
      '......O.....',
      '#W##########',
      '....g....*..',
      'xxxxxxxxxxxx',
      '..O....O....',
      '...........G']],
    ['Lagoon','float across, then burn the exit', 25, [
      '......c.....',
      '~~~<<<~~~~~~',
      '~~~<<<~~~~~~',
      '..e.....*...',
      '##W#########',
      '.....O......',
      '..........G.']]
  ];
  function mirror(rows){
    return rows.map(row=>[...row].reverse().map(c=>({'<':'>','>':'<'})[c]||c).join(''))
  }
  function puzzle(day){
    const n=((day%512)+512)%512, block=n>>3;
    const a=n%8,b=(3*a+block)%8,bits=((block>>3)+a*5+block)%8;
    const [top,start,t1,upper]=entrances[a], [bottom,end,t2,lower]=exits[b];
    const map=[...(bits&1?mirror(upper):upper),'#####..#####','............',...(bits&2?mirror(lower):lower)];
    if(bits&4)map.reverse();
    return {day,a,b,bits,map,name:top+' '+bottom,tip:start+', then '+end+'.',target:t1+t2}
  }
  function streak(history,day){
    let d=history[day]?day:day-1;
    const first=d;
    while(history[d])d--;
    return first-d
  }
  function record(history,day,time,coins){
    const old=history[day];
    return history[day]={t:Math.min(time,old?.t??Infinity),c:Math.max(coins,old?.c??0)}
  }
  return {today,date,puzzle,streak,record}
})();
if(typeof module!=='undefined')module.exports=Daily;
