// 帽子シミュレーター（金木シンジの顔）。ゲーム（v19.js）の drawPlayer / drawFaceHi / faceDraw と同じ計算で、体の絵と顔を重ねます。
(() => {
  'use strict';
  const FACE_SRC = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAgKADAAQAAAABAAAAgAAAAABIjgR3AAAYX0lEQVR4Ae1dz28kx3Uu2tL+tNaiKUoaxtFSu7DkYD2AbQFBCO3BhgHHh+XFAA9BgNyyOdjXHOKT/wSfDERHAYYPupkrGAgSgEBkMAHiRMGskkiGpNEiIjemuVSWWu1aK4V53+v6al7XVPfMkDM1Q6oL6Klfr6q76vvee9XV3aRzTWhmoJmBZgaaGWhmoJmBZgaaGWhmoJmBZgaaGWhmoJmBZgaaGWhmoJmBZgaaGWhmoJmBZgaaGWhmoJmBkzkDcydtWPPz8wepMT1+9qr7vVTcv/9aqN7b2ztx4w+DGzJxrCYA4F49e9a9dv9+aXgoswH1V89+1b3jnnBbAri00+orD56S+D0vetH9WurPnHnDPXhwRYnxVSHJXandk2Nra/1YzY0f1MjRTA9yWMDdo869drdHirMCpNX01KyI9gdioJ4WIiXLspNIipkkAIAHQDZQi1mmWn9ZgL/ZAx51MbCUj+M6ORCoLpwkIswaAYL/BuAxCQAKiZByBQQtbsc2rGc8yFIMIgKsjD/XrM0jhzgwnpkLF5CSWh9r6tWzS7IG2CoNLAa8VCmZmAB1wKNua77llva2tZuHWy336FKRRgHyO1dcqFch+TmuVmEWCBC0npPJOAaO5YMAhxzaWrm4L5KAWs41A8vRB9M2RrkNaMd6f75ZmFN7ibXpWbjYSgLYK48BRZ0tqwLY9lGVJoBxfVyOPIIlC/KwCp/Mv+L2ltbcs2I53j1GdxDTJsBQ4GOSB4WYAJSHVrKuyiLEwKJtHfhxHeV5zuPkDqZGAAGlz+dzAkeJCa5tY4G25UhDPlUf9xODbPNII8SWQAv9z3EhwbQIMBbNj0GjtqcABi5WnjIxIayMBZTpmAhcA7A+jmedCMeWADFQBDQGwMpVydg2Vt6Wx+lRiDDLJJgGAY6s/TFIKWCtDMFKycXApvLsi+2Zh2zsDmyZ7WtWSfA5e5HHKU0wGFtQkCYwqJfJT/r9uvHa/tAHz7O0tKrN2D/7sHm4Ba4PWC/9HZn47GuccW4CHHkSAAzAYMzJYBmBSwAQ1gCUYdtUnoBTBjHkYp9PsG25JYNtL+Q58vhtf+NI53YBY52AGLhBEwL5FLBsRxIhn5Ib5nwA35KBfdt4ltxBTgKMBfxhQLCTPY60JUZVfzHwIAFDyiLMCgke4UWe1Dh+VyAe5xtnziS1PZYbJh8DHedtH3QH0ybCsbEAw2r+IMAtCL30aXnA9EEvO0Iqtg60BOyC+SoyTJsAWRaBAt6hzT+APyr4rVNbrvWw/yBIAB9PGVPnqQKO5WzDPPtkPGg9QEtA+dxxFgIcdlCc3Kr20HZ7QE7B9oAzr+3Pyy8PSW4/uqTFcAGF1dhzVx70eEpArS/XBuaHMqZIk6nyun6mSYJcLqA3s/FsVeRT4A8y7wB/YLjXA79fdt69ceb+kdYEAJ9aT9BThIjPre8ZuJdy4RFOP3ELsHpl6cjgU8vDVY+SWBBhHAgG/GApYC0CcWAFngqbSEWj6t8Y2BT4tjUJYcuYxksn07AEEyfAa1vld/Y44Ko41vyU1sOf20AwbZmmCfyuaP3HhckvybJehHt93u3bxevr1xdQ06vqWU7gY8KwfprxxAmAwcWgVg3YylHre9pZ+HdtC1/uA4ADuK/877zGSIdjW9JyIGg/z0iCFoHgMw597gULMAxgBBfnICFsGfqw/dg6tkGMADeQO0zc5wio6gJSO2vxYEkAaj3BB6CqoQIS0gjxtwG2L7Qvvg04WwAvIK/Kq+MM6w+ZMrFYiZ6LwHcEF6SP/zICg5MAmgDbNFtaIrCMMcDnu4c5bw0nbgEIJgdaFVeBD3klwpDgQ57kQKyEuYXSXiAZlh9p9wphCeQchSvAK+m39VuBnsDg1GHAZxuCP/gs45WYOAFwucNoP+RIFmo+ylKBcowhg7Q92A4keOWTebf+tnNW80GC7icdBxLwUPfgSdB6+K57mp0MEVvtJqi2mS2zaduO8ovu+sgLZ7YdNc7iAgYRANofwBRgWnPlRV4YlF/F1xJEZNzOonOLOxpvLxnbL1XQ8OWn2659vuPcs1Lwbui9RxC4AwmwHu+4F/TzspRJL6T63x9EeSwfAw0SxGXsD3EuN5DFAmBANPFIVwUAWwIfZhkHA7QTt2xxOepZJjJuWcBHLCQA4IVZh1ARuqc6TBYkABEk0DXwnGh3yd3scwUxcNRoliNmWdFz+beujpK5bgknTgBqP2MOkDG1v1KrvTZSnuCEPBKWJMyjDKt+EEEOJZcAqiHusyjV37AuQHu0lW+KvyZ2AAHA1oFLYBGTDNow+qmri0Qnnp04AUYeAcG0MdO2sxSIcRnyaMv2ngy2m5CGFZCjPdcJRWhXEHNPHMHvglYTQMa9Bv0pypAc/RLVJTmswFz16cdXI1pe+Qp4yQIAKIJI0HAZLBvlknz7YNZN286BrAEItDf/oVrWBKh38sV5d79TFMv5uR7A/cFhwAQRYsvAfkiScA0mMem1QA4LUAm+GWfWZAC/4qysD+7Ay12SvyjAUAdaLJMCnzJ1cY6NoRwEOJqVGUb7sfLHYYNvF279oOmpw7ZB2luE9gPRfrECSgKxJlxIwhUQ0Lgp8pYY1HDGg+RT9ZMuy0GAyjHQ/AcBgOZNt5r9OvAJOGN0QiKwDO3lUBLgds/c8kG8MngSoB7WQEmgC0KU3HUXEUmwYBclZfdg622asiirIwflJhlnIQCAToVw7y+V3OId6O8JLgBhOtU5yYC6CiJdez7V0JcJCdQKIPbrhcIKfCR/WOajWisQ90qgpw12fF3IZyFA1S1g6oIGleFFDiWLAZ8vd/CWL8TozBNh/Xa6Z0sCm1ZpYwnUMgnpsEOIbWJQOqXVqbMA+GFkYzX5gvm7BKl+x1GWhQCpC01ZhWAFUg1Q5kGnP0YRwEcecfxEMOwD+LbBFSAfhT7wbb0Qobwg/EhsQDmkALYab9O2JdudRmH0NPBclLftxpXORYC5+IJp/vnghvWVJBDwg6Z7Yeax189+EDMdTD/9t10PSB833iwOdMd0JRHwh8iwPtG+fi87hOVAgAkoa5lHjINyrGeM5w6LzGSMcxGgckggQgm0lKTXfFRR+wl+ANu0g8tBOSxCKaCfivUA5CrBlzqsB3pW4LTfG0Srw4XULd5zUVc5CJGTAMEKrC4Vz/Q53j5rAE3jASFoHbVYkjH4XGO8LMDjuC4yKMNBtyBFRRASVLkCWAEEEKGPDOIGwmJw68PKJ4VVGl703Pt9spcspSwxLreXS3WTyOQkQO/6yw/oeia7J9FL8bZQSqj9jCFE8NcEbPcV5168c8etSjnXGKiHNQBplDg7UklXgA6iQBKguI8EUrb8WNvhCSP+oGRVsGYfMsyX5GWBNy8+noQ5Lem3RMC+F3DZ/arUZBKZ6RDAvJETm3A+FCpt4RoSYBIAJNoR/DAxv3Hu37//fbcuBX11Xmgb1se7gnXM+IC9gaQ1cKf1r4mG80YJgJoCHdodlzMPc3/eaDyc1486rwarGZ1ibNmsBIBWUjMBYAy+jkrAJviMWU43QJLYWXhJMn8h/f98Y8MhjQBXc33ZubUv7oWngdoW7sScB7J1wVqFQg5/dbg6EFRqN2KAD7PPsj9ZWAmLPtwBfKP9vjvX6Qq1ijDKyyi+yaGirAQQrVRGr29tqYZCS3ng6tcu7QXwOZoqEmDdQDJRFn29IiS4LuoE4PuI4oHX9QUbiW8fFIIr8LKtrYcBqFRbgEygEYMQMO17/r4eZLjs5BUlH875+L+lHmm4hu8s1KxW2XAM8cx8HAotrQogQdjThzu4JYeU6eJRiGBDWB/AzDMQeOYlLhHLlA9K4k2irtddgpxqA9ABNP58HAPy2EEq/PyTDou8nd1t9yLKF953X0YsYUd/9/V30j9ZLUDVYFYvil8eYJJLgMmLHn3a7TvnYo+xug2QxoRSX6a8LnnNft6A180GBJADf1E0DiBGcXN6W6zAHbcooC+L+XdyX3FRCPEfYgUe85YibjuJ/NQJADPeemJrdI0UUEGCKiJgsrSuDvwhzH+Y9K+HlCZotpGhzy9LlP+c7DfE50PzQYwLKlh4+e+2i9wdocOXxC0gt7LQlQVgR91l3Oe481NxAQAd/lo+G3OtMwI+dkAGrMaTA/fgttxWeoPHgJ/UepxzFBL4i8BLpdu77+CsGmJXAEKgDAfJ8Uci+W9yIN9Wk78sOdzmgQh0f/PiBj4v1rArZXlCdgJcXRKfjfFekI82AL748rEEA7btr7b/Q4CvhLmJM+y5JQET/5DCBoJP4EECyEG7GZbbm+7vOs59t42JwILmj6X+jtvcfdOttLtOV4IUnnCcnQAkezD7AMFrf1jo+UFb8FCHfCxTNT+2bVLmEOBjHXADa06x/63bov+PXgxWgOeg1uN2Drr9hPzdAacbx8Xe3w8XnnQrz+5LGViE+DGhxmVdD5xRyyDm/5/zmH85uctOANz7v/z8XgBSN2NwJYlgQR8F/ERX5SIL/iHcALaEu+ely49vO/ybmfckCeCvnv2m7G38q4O5v7z1T/pa+qr8UwtYjc7Nz7lrW//nzfuC+PlTovGPSeW+e7vTdV1ZH3wH2p855F4EHrz8vR74w4yVGs94UBsQZaD2204sGaQ83PNbGaa5EJQ2y0+19d2AVe+vYfJbW5+quT8nr40tt592Cj7aCsm6t8Xmu9/qBymb7+66zfu4z98Xw/9n4gqWew+X7OoSbSccshLg+gtiwt8qRjQQpDz7IEeaXgXYA3ZRelpu7+qHJCsLH7r21wC4jNe7fsiufkVuH2Vcf3NZ6vSFgj91vxTt/5kcf+k3fnKaf1xfdheAk9pAIiQ1nCRYsC3q07Yf9l1qEWm8ravVfgi+LhZCIqwD9Mkg+rqJCuf+R/77mDt33q2c+4I4/qJsXbyAhsflNzmGL8nu4JvFO4bn9uUWwctnjLIRQLZmD/RZvJ8IAGUBYprl65wwkIBEiCeGMnH5CPmBoNu+4AKEBBpIJLEAL+z+zrkHz7r2pX/wleLzt9tiEjr64Gn9AxkrrlUeVuGJZRGekTuBrmwKtdxqW1gkFiG39uM6sroAHXgVmMWsBFKAEEqKOpDZF2PfR23k7zhqZYasVPIIcK2Hm3L0wEfz7kZHr39VtB9HKXzdycr/RSc2w/05dgGf2Q8uoySXIZPFAojvP9DbXQwIq2cGAFcHMOUY2/19ljG2JPB90ppQZFyx3RbG10PYGCrG0dFFJJ8erkPjF4uzqgUI2u/cf0px8dLnLbfy+QX34bgubsR+slmAsDfvL9BqN4B66dZS3zf8EKVr4AuhQ40PZLCEqGg00PyfXxXCypEKosUIqytFrK+QS1LB/5eiTMGXdZ8GuAwQQsi58dtvuYPdTVn44bbQuc1Pd93qz91cIZj3N4sFiMEgqFgh44VObAvLK7HFyGXC8Dwfj3PrrAMIhdC6J+2sVdHSmh/6boi8LocHsqZFuSol7+8E1jcLQqjP99q+jtYkAdJy/s1/PO+3gzfdyoUF9+1fbEwFfFzOxC2ALv5wpigAfIDI5/rxs319O/iWNMIhpp+AK9gGcC2vcQ2wLiFY8ENhRcJqvk0nxNuXOsXtHq4DawwBHCQAgUv+X0hx7ZuwKLfktbLt4vP1L0t2iiGLBSi96i2TpL5Z7ovX3xbtlclaW0zMAL7lN5rTWixrOp77kxSIS5ZAJp6B1oZ5xurHU9oMAQB+T3SXMRshfl0OaUc/r1XxwnJZSkGGXa3VdYBuI0t249V9LVz5w65buSja/9PpaT8uZOIWYPugMNU4GbaBYfIxMfqlDjR5GTU+gAg8AD7TiCFrQ5SvsgQlC2DbV4FPmRT4qPPg2/WDfk7OdhL/re8bVkAXgrxWIebmrmeF7BVMG3xc8uQtgDXBfpL4vj5fB8fbPXFQjY8Lozye99O6gFxrHA3m2FiBqNlw2SoLIK0BfskCYFcPIOOc4mZucBG4I3kJq/JU6MYb0u4K9gdkE0lcxrQWfcUV9X45Zb2ScacArpDAvgAK4JG3ZTxtIAULEFODbFkiHbuCKvOfaNpfVGUB+iWLPyQh4OO9hvW/LwR0m/hxSUv5NRAApFxelbnozgz4uNKJu4D197bCCrdY7ZfJgItgIPjhvT5UWPATWk1ZkorrAvapz++x+MMxbID240AAEXBUBe//lWx+ARiuGdcrwP/VrySW9MbOvvvRq/ke9VZdsi2fOAHsyeKVPusA3toj/tVtMesaALwFn8KYVBwVQa3KvYrKqLhkxqO6kLVkQOHrkfmXInwsAoLp3j/WKwwCvt4SiiW49j0p/CIrZieevAuIxkotZ7Fq8EPZB7Bg2zQFCbpMqhIAeaQh+7EcEmgFipz81mg9wKcvtwu60JaJOlcgGq+L2XvyfsBtaUDwhYD2KeC1T0X7f/Mt9+2fTXfFzyHZOIsFiH29zavJ3pFLgtbaw14lwUaZJYKVGTE9EHxr+o0L0DeCcK4AfvWJsQ5QzX9xdSbBx5VnsQDUegu8Ta/hSkACG2wexKgIvAtgtZ4LFgXW4SiBdwFRH3wtrHOvLYTtlGvFGoWFpxBVwRfyzP14fa4sODu5bBcmn2kdWNA5BfpRJzM2XpSMJYFk8V1fS74q0u/7vCz7JMlQrG5Fvh3Qt429XCqqNP3U+BQJpEzXDt4CBMBxAm+dsOrHfsHGopj9H8ye2bdzkcUC2BPyToALQnzKBRIQVADslk0L0Sqd2FtFGeUIPEot+CplNbFoVvqtBJ5SAD4V3pdCLOiwnfu8yGAd4T8YoWvQvj+g1m+kepmpsuwE4DcBFrRtuQtotfzqvxXNj9eqsNjjppFMvH5bYP7WgN0YinqpzHIxmBSgJWDlHyAh4EugFbghC02QQIGHvJBk7ieza/L14s1PlkUgz2dB190/gClH+Lpnl5I+JviSLfl6v7soD5rC10HsQ2O0E2CGCX3WQG7zNMTg285gIXDP7wO1H9njBD6uN7sFwElhBWSDSGNosVqFLh4JS+jqb+kHn3nji2LIyV/aUR+/NuZ76mAJxHeXArRetNoG1X5TELTflB2XZHYC4BNwPOKFLweoCFwX2EkD2Ngc0iBP/vDJt35SdErKThXFVb+lhVmVkCkvAQoLILdtIUTghx1CCMD8y3MBhrm/Pj6mn9eclQBqnv1iDukCVF5KHHvwWYzF4DChxvxbsNAVgWe5WgFYAJj45wp/Hk4ZWwLrYsRdHEfwMbasa4CSH6+5tw+TDtB5hMKahIBfp/0EnDF7Ql7Bpzb7xRzrXQy+ryBxgtwxTGS1ALh1W4sUO8yZmviQ620NQ6PjxaERC0mCbzUzVPYSBJ8xagYCGbuBXndyncdX+zGMrBYAJ8R9P46+sONLqPEAHscwgXIDwK/qypJBZar2AUw5SXNcTT/nIqsFwG0gN3C4oYML4SPd0gMhXuEw2i+ydaafXVXFBDPU19wCWrLM/djNhTbHNJFtANgKxhyRAJwvuzfAe3nWDRUPafrr+uojAIRjEhjtR/VJAB/jyOoCYvBxAbastEhEZV2wLmIU0282cCq7B/gEHAvAExyyEmAS8zjogU/pnASfcanSZAA+LQAWgCSDFzkp2o/hTG0N4Oey/0EObw+xGKwKftF3KL8Pa2EIkDT/9rwG/JMEPIeYlQA4qfX5vAjEYSEoaX25k18KUciDzqyCfxjTD/B9u0rwof0w/W+JJZBwEoHXgclPFhcgfwfwgCeMYyz8dPHH2z+J+xaDKfDjjiRfCagBfSD46PczAj6GmsUC4N/B6qtfD3HKKMDkV5l7AF91G5jQfnuLVjoLZRmXKhMZ0fyTrPV2xFksgJ4wBb5U9L3Gba8O6ZT2Dwtk3JfPV1oKX/9ZAR/DzWIBUrd31ufjw5E+K5ACHld8BPAb4DGB5ZCFAOVTFjld6OEDUIQqF1DUDny3z4uFCEBbd1AHPORm5TOtMICMibkc55Jn+weVq39ZBCaDtwAjr/ajzlLgkxyfZeA5TVksgLzwMSd/JLfvTkDdgJj/YA0iS3BY8FOgY8AN8IS9F2chAE6HLd/YCgTge9dTTo3o72PgCTg6bbS9PLXMZXEBPBlcAdIxEVAWFoWwAmL+R9rilSYEvwEdszl8yEoAXFZMAt30sXsBFny7gTP8mBptH2GushMA18ZHw0iHXT8u+p5DafGHFtutjuvcbbv2hU5RWPPbmPiayampmgoB7PVcx18Q9eDj7+3hjyojJuggAD4axd/jY3jp18f/RQyOpYmbGWhmoJmBZgaaGWhmoJmBZgaaGWhmoJmBZgaaGWhmoJmBZgaaGWhmoJmBZgaaGWhmoJmBZgaaGWhmoJmBZgaaGZjADPw/ibt8GGNzrkQAAAAASUVORK5CYII=';   // Boss_Face.png（ゲームの絵と同じ。128×128、絵のある範囲は x24〜103・y14〜112）
  const BOX = { x: 24, y: 14, w: 80, h: 99 };
  const DEF = { HI: 16, CH: 12, SX: 0, DX: 0, TILT: 2, ZOOM: 9 };   // ← いまゲームに入っている値（v19.js の HAT_FACE）
  const KEYS = ['HI', 'CH', 'DX', 'SX', 'TILT', 'ZOOM'];
  const P = Object.assign({}, DEF);
  const COL = { skin: '#f2c9a0', arm: '#e0b088', cheek: '#f0a090', hair: '#4a2e1f', hairD: '#3a2418', shirt: '#ece6d6', shirtD: '#c9bfa8', pants: '#3a62b8', pantsD: '#2a4a8c', shoe: '#4a3020', ol: '#1a1626' };
  // 向き：0下 1上 2左 3右 4左下 5右下 6左上 7右上（ゲームと同じ番号）
  const DIRS = [[0, '下'], [2, '左'], [3, '右'], [4, '左下'], [5, '右下'], [1, '上'], [6, '左上'], [7, '右上']];
  const BASE = { 0: 'down', 1: 'up', 3: 'side', 5: 'dd', 7: 'du' }, FLIP = { 2: 3, 4: 5, 6: 7 };
  const $ = id => document.getElementById(id);
  const cv = $('cv'), ctx = cv.getContext('2d');
  const COLS = 4, CW = 32, CH_ = 34, OX = 8, OY = 12;   // 1マス＝32×34（体の絵16×16を、左8・上12の位置に置く）
  let face = null, sel = -1, drag = null;

  // ---- 体の絵（drawPlayer の、帽子なし・歩きなし版）----
  function sprite(dir) {
    const c = document.createElement('canvas'); c.width = 16; c.height = 16; const g = c.getContext('2d');
    const r = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); }, p = (x, y, col) => r(x, y, 1, 1, col);
    const { skin, hair, hairD, shirt, shirtD, pants, pantsD, shoe, cheek, ol } = COL, f = 0;
    if (dir !== 'side') {
      r(5, 1, 6, 1, hair); r(4, 2, 8, 3, hair);
      if (dir === 'dd') { r(4, 4, 2, 3, hair); r(11, 4, 1, 2, hair); r(6, 4, 5, 4, skin); r(6, 4, 3, 1, hair); p(10, 4, hair); r(5, 7, 7, 1, skin); r(6, 8, 5, 1, skin); p(8, 6, ol); p(10, 6, ol); p(11, 7, cheek); }
      else if (dir === 'down') { r(4, 4, 1, 3, hair); r(11, 4, 1, 3, hair); r(5, 4, 6, 4, skin); r(5, 4, 3, 1, hair); p(9, 4, hair); r(4, 7, 8, 1, skin); r(5, 8, 6, 1, skin); p(6, 6, ol); p(9, 6, ol); p(5, 7, cheek); p(10, 7, cheek); }
      else if (dir === 'du') { r(4, 5, 8, 3, hair); r(5, 8, 6, 1, hairD); r(11, 5, 1, 2, skin); }
      else { r(4, 5, 8, 3, hair); r(5, 8, 6, 1, hairD); }
      r(4, 9, 8, 3, shirt); r(4, 11, 8, 1, shirtD); r(3, 9, 1, 3, skin); r(12, 9, 1, 3, skin);
      r(5, 12, 6, 2, pants); r(7, 13, 2, 1, pantsD);
      r(5, 14, 2, 1, skin); r(5, 15, 2, 1, shoe); r(9, 14, 2, 1, skin); r(9, 15, 2, 1, shoe);
    } else {
      r(5, 1, 6, 1, hair); r(4, 2, 8, 3, hair); r(4, 5, 3, 3, hair);
      r(7, 5, 5, 3, skin); r(8, 4, 3, 1, skin); p(12, 6, skin); r(7, 8, 4, 1, skin); p(10, 5, ol); p(11, 7, cheek);
      r(5, 9, 6, 3, shirt); r(5, 11, 6, 1, shirtD); r(7, 9, 2, 3, COL.arm); r(5, 12, 6, 2, pants);
      r(6, 14, 2, 1, skin); r(6, 15, 3, 1, shoe); r(9, 14, 1, 1, skin); r(9, 15, 2, 1, shoe);
    }
    // 黒いふち（ゲームの絵と同じ見た目にするための、まわりの線）
    const d = g.getImageData(0, 0, 16, 16), o = c.cloneNode ? document.createElement('canvas') : null; o.width = 18; o.height = 18; const og = o.getContext('2d');
    og.fillStyle = ol; const A = (x, y) => x >= 0 && y >= 0 && x < 16 && y < 16 && d.data[(y * 16 + x) * 4 + 3] > 0;
    for (let y = -1; y <= 16; y++) for (let x = -1; x <= 16; x++) if (!A(x, y) && (A(x - 1, y) || A(x + 1, y) || A(x, y - 1) || A(x, y + 1))) og.fillRect(x + 1, y + 1, 1, 1);
    og.drawImage(c, 1, 1);
    return o;   // 18×18（まわりに1ドットずつ）
  }
  const SPR = {};
  function sprOf(d) {
    if (SPR[d]) return SPR[d];
    const flip = FLIP[d] != null, src = sprite(BASE[flip ? FLIP[d] : d]);
    if (!flip) return (SPR[d] = src);
    const c = document.createElement('canvas'); c.width = 18; c.height = 18; const g = c.getContext('2d'); g.translate(18, 0); g.scale(-1, 1); g.drawImage(src, 0, 0);
    return (SPR[d] = c);
  }

  // ---- 顔（v19.js の faceDraw と同じ）----
  function faceGeom(d) {
    const ww = P.HI * BOX.w / BOX.h, right = d === 3 || d === 5, sd = d >= 2 && d <= 5;
    const px = 8 - ww / 2 + P.DX + (sd ? (right ? P.SX : -P.SX) : 0), py = P.CH - P.HI;
    return { ww, hh: P.HI, px, py, right, ax: px + ww / 2, ay: py + P.HI * 0.9 };
  }
  function drawFace(g, d) {
    const { ww, hh, px, py, right, ax, ay } = faceGeom(d);
    g.save();
    g.imageSmoothingEnabled = $('smooth').checked ? true : false; g.imageSmoothingQuality = 'high';
    g.translate(ax, ay); g.rotate((right ? -1 : 1) * P.TILT * Math.PI / 180); g.translate(-ax, -ay);
    if (right) { g.translate(px + ww, py); g.scale(-1, 1); g.drawImage(face, BOX.x, BOX.y, BOX.w, BOX.h, 0, 0, ww, hh); }
    else g.drawImage(face, BOX.x, BOX.y, BOX.w, BOX.h, px, py, ww, hh);
    g.restore();
  }
  const hasFace = d => !(d === 1 || d === 6 || d === 7);   // 上・左上・右上は顔を出さない

  function render() {
    const S = P.ZOOM, rows = Math.ceil(DIRS.length / COLS);
    cv.width = COLS * CW * S; cv.height = rows * CH_ * S;
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#5bbd4a'; ctx.fillRect(0, 0, cv.width, cv.height);
    DIRS.forEach(([d, nm], i) => {
      const cx = (i % COLS) * CW, cy = Math.floor(i / COLS) * CH_;
      ctx.save(); ctx.beginPath(); ctx.rect(cx * S, cy * S, CW * S, CH_ * S); ctx.clip();
      ctx.translate(cx * S, cy * S); ctx.scale(S, S);
      if ($('grid').checked) { ctx.fillStyle = 'rgba(0,0,0,.10)'; for (let y = 0; y < CH_; y++) for (let x = 0; x < CW; x++) if ((x + y) % 2) ctx.fillRect(x, y, 1, 1); }
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(sprOf(d), OX - 1, OY - 1);   // 体の絵（ふち分、1ドットずらす）
      ctx.save(); ctx.translate(OX, OY);
      if ($('face').checked && hasFace(d)) drawFace(ctx, d);
      if ($('guide').checked) {
        const gm = faceGeom(d);
        ctx.lineWidth = 0.12; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.setLineDash([0.5, 0.4]);
        ctx.beginPath(); ctx.moveTo(8, -OY); ctx.lineTo(8, 18); ctx.stroke();   // 体の真ん中（x=8）
        ctx.strokeStyle = 'rgba(255,230,60,.95)'; ctx.beginPath(); ctx.moveTo(-OX, P.CH); ctx.lineTo(CW - OX, P.CH); ctx.stroke();   // あご（CH）
        ctx.setLineDash([]); ctx.fillStyle = '#ff3030'; ctx.beginPath(); ctx.arc(gm.ax, gm.ay, 0.35, 0, Math.PI * 2); ctx.fill();   // 傾きの軸
      }
      ctx.restore();
      ctx.restore();
      ctx.font = `bold ${Math.max(12, S * 1.6)}px sans-serif`; ctx.textBaseline = 'top'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.fillStyle = '#fff';
      ctx.strokeText(nm + (hasFace(d) ? '' : '（顔なし）'), (cx + 0.6) * S, (cy + 0.4) * S);
      ctx.fillText(nm + (hasFace(d) ? '' : '（顔なし）'), (cx + 0.6) * S, (cy + 0.4) * S);
    });
    for (const k of KEYS) { $('v-' + k).textContent = k === 'TILT' ? P[k] + '°' : k === 'ZOOM' ? '×' + P[k] : (+P[k]).toFixed(2).replace(/\.?0+$/, '') || '0'; $(k).value = P[k]; }
    const g = faceGeom(0), n = v => (+v).toFixed(2).replace(/\.?0+$/, '') || '0';
    $('out').value = `HI: ${n(P.HI)}, CH: ${n(P.CH)}, SX: ${n(P.SX)}, DX: ${n(P.DX)}, TILT: ${n(P.TILT)}`;
    $('info').innerHTML = `正面（下向き）の顔：<br>左上 (${n(g.px)}, ${n(g.py)}) ／ 大きさ ${n(g.ww)}×${n(g.hh)}px<br>あご (${n(g.px + g.ww / 2)}, ${n(P.CH)}) ／ 顔の真ん中 (${n(g.px + g.ww / 2)}, ${n(g.py + g.hh / 2)})<br>体の真ん中は x=8。顔の真ん中との差：${n(g.px + g.ww / 2 - 8)}px`;
  }

  // ---- 操作 ----
  function cellAt(ev) {
    const r = cv.getBoundingClientRect(), S = P.ZOOM, k = cv.width / r.width;
    const x = (ev.clientX - r.left) * k / S, y = (ev.clientY - r.top) * k / S;
    const i = Math.floor(y / CH_) * COLS + Math.floor(x / CW);
    if (i < 0 || i >= DIRS.length) return null;
    const cx = (i % COLS) * CW, cy = Math.floor(i / COLS) * CH_;
    return { i, d: DIRS[i][0], x: x - cx - OX, y: y - cy - OY };
  }
  const n2 = v => (+v).toFixed(1);
  cv.addEventListener('pointermove', ev => {
    const c = cellAt(ev); if (!c) return;
    if (drag) {
      const r = cv.getBoundingClientRect(), k = cv.width / r.width, S = P.ZOOM;
      P.DX = Math.round((drag.dx + (ev.clientX - drag.x) * k / S) * 4) / 4;
      P.CH = Math.round((drag.ch + (ev.clientY - drag.y) * k / S) * 4) / 4;
      render();
    }
    $('hover').textContent = `${DIRS[c.i][1]}向き：体の絵の中の座標 x=${n2(c.x)}, y=${n2(c.y)}（0〜16。真ん中は x=8）`;
  });
  cv.addEventListener('pointerdown', ev => { const c = cellAt(ev); if (!c) return; drag = { x: ev.clientX, y: ev.clientY, dx: P.DX, ch: P.CH }; cv.classList.add('drag'); try { cv.setPointerCapture(ev.pointerId); } catch (e) { /* noop */ } });
  const up = () => { drag = null; cv.classList.remove('drag'); };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('contextmenu', e => e.preventDefault());
  cv.addEventListener('dblclick', e => e.preventDefault());
  for (const k of KEYS) $(k).addEventListener('input', () => { P[k] = +$(k).value; render(); });
  for (const id of ['grid', 'guide', 'smooth', 'face']) $(id).addEventListener('change', render);
  window.addEventListener('keydown', e => {
    const st = e.shiftKey ? 0.05 : 0.25, m = { ArrowLeft: ['DX', -st], ArrowRight: ['DX', st], ArrowUp: ['CH', -st], ArrowDown: ['CH', st] }[e.key];
    if (!m) return; e.preventDefault(); P[m[0]] = Math.round((P[m[0]] + m[1]) * 100) / 100; render();
  });
  $('reset').addEventListener('click', () => { Object.assign(P, DEF); render(); $('copied').textContent = ''; });
  $('copy').addEventListener('click', () => {
    const t = $('out').value, done = () => { $('copied').textContent = 'コピーしました：' + t; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, () => { $('out').select(); document.execCommand('copy'); done(); });
    else { $('out').select(); try { document.execCommand('copy'); } catch (e) { /* noop */ } done(); }
  });
  // 画像を読み込んでから描く
  face = new Image(); face.onload = render; face.src = FACE_SRC;
})();
