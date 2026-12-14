const $ = s => document.querySelector(s)
const theme = $('#theme')
const pdf = $('.doc a')
if (pdf && location.protocol === 'file:') {
  pdf.removeAttribute('download')
  pdf.target = '_blank'
  pdf.lastChild.textContent = 'PDF 열기'
}
function labelTheme() {
  const label = document.documentElement.dataset.theme === 'dark' ? '라이트 모드' : '다크 모드'
  theme.title = label
  theme.setAttribute('aria-label',label)
}
labelTheme()
theme.onclick = () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = next
  try {localStorage.setItem('dg-theme',next)} catch {}
  labelTheme()
}
function menu(open) {
  $('#nav').classList.toggle('open',open)
  $('#toggle').setAttribute('aria-expanded',String(open))
}
$('#toggle').onclick = () => menu(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if (!e.target.closest('#toggle')) menu(false)})
document.addEventListener('keydown',e=>{if (e.key==='Escape') menu(false)})
const dialog = $('dialog')
if (dialog) {
  dialog.setAttribute('aria-label','자료 확대')
  for(const btn of document.querySelectorAll('.zoom')){
    btn.onclick = () => {
      const img = btn.querySelector('img')
      $('dialog img').src = img.src
      $('dialog img').alt = img.alt
      dialog.showModal()
      $('dialog div').scrollTo(0,0)
    }
  }
  dialog.onclick = e => { if(e.target === dialog || e.target.closest('button')) dialog.close() }
  const sections = Array.from(document.querySelectorAll('.cases section'))
  function markSection(){
    const last = window.scrollY + innerHeight >= document.documentElement.scrollHeight-3
    const selected = last ? sections.at(-1) : sections.filter(s=>s.getBoundingClientRect().top<155).at(-1)||sections[0]
    for (const a of document.querySelectorAll('.toc a')) a.classList.toggle('active',a.hash==='#'+selected.id)
  }
  markSection()
  window.addEventListener('scroll',markSection,{passive:true})
}
