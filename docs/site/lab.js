(() => {
  const root = document.querySelector('#lab')
  const el = id => root.querySelector('#' + id)
  const say = text => { el('feedback').textContent = text }
  function choose(id, callback) {
    const buttons = [...el(id).querySelectorAll('button')]
    buttons.forEach((b,i) => b.onclick = () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', String(b === item)))
      callback(i)
    })
  }
  const hints = [
    ['找主语','She 是一个人。每天都做的事用一般现在时，go 在这里变成 goes。',1],
    ['分辨时态','every day 表示习惯。第三人称单数加 -es。进行时还需要 is。',2],
    ['用反例验证','换成 They 就用原形。若强调此刻正在去，要把整句改为 She is going to school now.',4]
  ]
  let level = 0, pick = null
  function draw() {
    const [method,hint,days] = hints[level]
    el('method').textContent = method
    if (pick === null) return
    say((pick === 1 ? '答对了。' : '应选 goes。') + hint + ' 建议在 ' + (pick === 1 ? days * 2 : days) + ' 天后重做原题。')
    el('retry').hidden = false
  }
  choose('levels', i => { level = i; draw() })
  choose('answers', i => {
    pick = i
    el('mark').textContent = ''
    el('again').querySelectorAll('button').forEach(b => b.removeAttribute('aria-pressed'))
    draw()
  })
  choose('again', i => { el('mark').textContent = i ? '再想想。friends 指几个人？' : '正确。复数主语用 go，时间状语没变。' })
  draw()
})()
