function drawing(n){
const path=(d,fill='none',w=1.6)=>'<path d="'+d+'" fill="'+fill+'" stroke-width="'+w+'"/>',p='var(--paper)',s='var(--shade)',h='url(#stripe)',k='currentColor',rep=(c,f)=>Array.from({length:c},(_,i)=>f(i)).join('')
const helmet=path('M62 105C66 65 84 39 134 30C177 22 209 52 216 94L234 105Q242 110 230 114L172 136Q162 139 145 135L63 116Q53 112 62 105Z',p,2)+
path('M65 107C66 64 92 34 134 31Q98 48 104 94L110 103L154 110L148 119L68 108Z',s,0)+
path('M65 106Q68 65 99 46Q77 71 86 91L101 104L126 110L131 117Z',h,.7)+
path('M63 101L62 91L106 101L118 98L139 105L147 116L218 98L220 103L147 123L63 103Z',p)+
path('M62 102L148 122L219 102L236 109L165 134L61 110Z',s,1.3)+
path('M61 110L166 134L236 109M62 105L147 125L219 105M153 124L167 131M172 117L189 123M201 109L210 115','none',1)+
path('M134 31Q177 26 193 97L180 101Q171 52 145 41M112 35Q142 37 154 94L166 99Q155 51 129 35M96 45Q114 44 120 79L110 76Q105 52 88 53',s,1.2)+
path('M102 39Q117 26 143 26C181 26 201 68 205 92L192 96C179 43 152 22 102 39Z',p,2)+
path('M146 27Q185 28 199 94M111 37Q146 32 161 92M167 35Q188 52 196 85','none',.9)+
path('M103 101L105 89L115 88L132 92L137 104L137 119L124 121L104 116Z',p)+path('M107 93L123 97V116L107 112Z',h,1)+path('M123 97L132 94M124 116L136 113M111 98L119 100V110L111 108Z','none',1)+
rep(6,i=>path('M'+(75+i*4)+' '+(75-i*2)+'l1 -7','none',2))+
path('M152 87L172 82L175 97L155 102Z',p,.9)+path('M163 87L164 97M158 93L169 90','none',2.6)+
path('M66 114L164 137L222 117L202 124L163 140L75 122Z',h,.7)
const rings=(x,y,r,f=p)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke-width="1.7"/>'
let art=helmet
if(n<=4)art=rings(150,80,54,s)+rings(150,80,48)+[0,90,180,270].map(a=>'<g transform="rotate('+a+' 150 80)">'+path('M150 40L161 81H139Z',a===0?k:h)+'</g>').join('')+rings(150,80,7)+rep(36,i=>'<path transform="rotate('+i*10+' 150 80)" d="M150 33v5"/>')
if(n>=12&&n<=15)art=rings(150,80,60,s)+rings(150,80,55)+rep(5,i=>'<g transform="rotate('+i*72+' 150 80)">'+path('M150 80C116 64 125 23 162 33Q188 40 170 52Q148 56 150 80Z',s)+path('M150 80Q124 62 143 39Q134 64 150 70Z',h,.6)+'</g>')+rings(150,80,13)+rings(150,80,7,h)
if(n==16||n==17)art=path('M129 103C126 82 110 79 110 57A40 39 0 0 1 190 57C190 77 172 86 171 103Z',s,2)+path('M121 61Q116 40 147 26Q124 42 129 69L141 102H132Z',h,.7)+path('M145 104L136 61L143 68L150 61L157 68L164 61L155 104M140 123Q149 147 161 123')+rep(4,i=>path('M131 '+(103+i*7)+'l36 -3q10 3 2 7l-36 3q-10 -3 -2 -7',p))
if(n==18||n==19||n==20)art=rep(45,i=>{let b=Math.round((7+Math.sin(i*.68)**2*50)*Math.exp(-((i-22)**2)/250)+3);return path('M'+(40+i*5)+' '+(80-b)+'v'+2*b,'none',2.8)})
if(n>20&&n<24||n===43||n===45)art=rep(3,i=>'<g transform="rotate('+i*60+' 150 80)"><ellipse cx="150" cy="80" rx="68" ry="23" stroke-width="2"/>'+rings(85,86,5,k)+'</g>')+rings(150,80,11,h)
if([24,25,40,44].includes(n))art=path('M142 140Q82 117 117 56Q116 73 130 79C123 50 156 46 145 15Q183 41 176 77Q189 69 190 54Q222 119 159 140Z',s,2)+path('M142 140Q90 110 117 62Q113 99 134 98Q131 60 162 43Q140 72 149 97Z',h,1)+path('M150 141Q116 126 145 92Q145 103 152 104Q165 90 161 77Q194 124 150 141Z',p)
if(n>=26&&n<=29)art=path('M150 18L224 139H76Z',s,3)+path('M150 30L213 133H87Z',p)+path('M150 52H166L148 86L169 79L140 124L149 95L131 101Z',k)
if([30,35].includes(n))art=path('M127 58V33H173V58H164V42H136V58Z',h)+path('M77 63L91 50H220L225 55V117L212 131H77Z',s)+path('M212 63L225 55V117L212 131Z',h)+path('M77 63H212V131H77Z',p,2)+path('M134 74H155V87H169V106H155V120H134V106H120V87H134Z',h,2)
if(n==31)art=path('M139 103H161L165 127L187 132V136H113V132L135 127Z',h)+path('M74 29H226V112H74Z',s,2)+path('M79 34H221V101H79Z',p)+path('M90 90V75L108 65L128 75L167 49L207 66V90Z',h,1)+rings(150,106,2)
if(n>=32&&n<=36&&n!=35)art=path('M80 79L211 24V122L80 96Z',s,2)+path('M82 95L208 119L187 96Z',h)+path('M75 76H95V98H75ZM116 103L143 108L153 139H130Z',h)+rep(3,i=>path('M222 '+(53+i*20)+'l22 '+((i-1)*12),'none',2.7))
if([37,38,39].includes(n))art=path('M43 125L104 49L122 72L160 25L195 83L213 62L256 125Z',p,2)+path('M53 125L104 49L89 92L109 83L87 125ZM86 125L160 25L146 77L159 64L119 125ZM174 125L213 62L199 98L214 88L202 125Z',h,1)+path('M136 57L146 61L159 53L169 66L173 57M90 68L103 62L111 71')
if([41,42,46,47].includes(n))art=path('M133 26H167V32H163V69L200 128Q206 139 192 139H108Q94 139 100 128L137 69V32H133Z',p,2)+path('M125 95Q136 89 150 96T178 98L198 133H102Z',h)+rings(143,77,5)+rings(155,62,3)+rings(158,86,4,s)+path('M137 32H163M141 42H149M141 50H146')
return '<svg class="art" viewBox="0 0 300 160" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><pattern id="stripe" width="4" height="4" patternTransform="rotate(32)" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="'+s+'" stroke="none"/><path d="M0 0V4" stroke-width="1.5"/></pattern></defs><g opacity=".18" stroke-width=".55">'+rep(23,i=>'<path d="M'+(18+i*12)+' 8V152"/>')+rep(12,i=>'<path d="M18 '+(14+i*12)+'H282"/>')+'</g><g opacity=".64" stroke-width=".8"><path d="M26 26H275M26 138H275M42 14V147M258 14V147M37 31L47 21M253 31L263 21M37 143L47 133M253 143L263 133"/><path stroke-dasharray="6 4 1 4" d="M4 82H296M150 2V158"/></g>'+art+'</svg>'
}
