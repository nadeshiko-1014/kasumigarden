// ローディング画面から画面遷移
const loadingAreaGrey = document.querySelector('#loading');
const loadingAreaBlue = document.querySelector('#loading-screen');
const loadingText = document.querySelector('#loading p');

window.addEventListener('load', () => {
  loadingAreaGrey.animate(
    {
      opacity: [1, 0],
      visibility: 'hidden',
    },
    {
      duration: 2000,
      delay:1200,
      easing: 'ease',
      fill: 'forwards',
    }
  );
  loadingAreaBlue.animate(
    {
      translate: ['0 100vh', '0 0', '0 ^100vh']
    },
    {
      duration:2000,
      delay: 800,
      easing: 'ease',
      fill: 'forwards',
    }
  );
  loadingText.animate(
    [
      {
        opacity: 1,
        offset: .8
      },
      {
        opacity:0,
        offset: 1
      },
    ],
    {
      duration:1200,
      easing: 'ease',
      fill: 'forwards',
    }
  );
});

const fadeElements = document.querySelectorAll('.fadein');
fadeElements.forEach((fadeElement) => {
  fadeObserver.observe(fadeElement);
});

// 花の情報
const flowers = [
  {
    name: "桔梗（ききょう）",
    image: "img/balloonflower.jpg",
    season: "spring",
    flowring: "6月～9月",
    inf: "当園は紫桔梗だけでなく、白桔梗や八重咲桔梗もあり、様々な桔梗を楽しめます。"
  },
  {
    name: "バラ",
    image: "img/rose.jpg",
    season: "spring",
    flowring: "5月～6月",
    inf: "有名なラ・フランスを筆頭に複数のバラがあります。"
  },
  {
    name: "チューリップ",
    image: "img/tulip.jpg",
    season: "spring",
    flowring: "3月～5月",
    inf: "様々な種類のものを一か所に集め、壮大な眺めを見ることができます。"
  },
  {
    name: "ひまわり",
    image: "img/sunflower.jpg",
    season: "summer",
    flowring: "7月～8月",
    inf: "ロシアやタイタンといった大型のものがあります。"
  },
  {
    name: "マリーゴールド",
    image: "img/marigold.jpg",
    season: "summer",
    flowring: "5月～11月",
    inf: "当園では主にフレンチマリーゴールドを植えています。"
  },
  {
    name: "ラベンダー",
    image: "img/lavender.jpg",
    season: "summer",
    flowring: "6月～7月",
    inf: "売店にて、当園のイングリッシュラベンダーを使用したドライフラワーやアロマオイルを販売しています。"
  },
  {
    name: "リンドウ",
    image: "img/gentian.jpg",
    season: "autumn",
    flowring: "9月～11月",
    inf: "青紫、紫、ピンクなど、色々な色のものがあります。"
  },
  {
    name: "ナデシコ",
    image: "img/dianthus.jpg",
    season: "autumn",
    flowring: "4月～10月",
    inf: "日本の原種を取り扱っています。"
  },
  {
    name: "彼岸花",
    image: "img/spider-lily.jpg",
    season: "autumn",
    flowring: "9月～10月",
    inf: "一般的な赤だけでなく、白や黄色などの色もあります。"
  },
  {
    name: "プリムラ",
    image: "img/primula.jpg",
    season: "winter",
    flowring: "11月～4月",
    inf: "ジュリアンやポリアンサ、マラコイデスなどの様々な種類があるので、違いをお楽しみください。"
  },
  {
    name: "シクラメン",
    image: "img/cyclamen.jpg",
    season: "winter",
    flowring: "11月～3月",
    inf: "当園では、ガーデンシクラメンを栽培しています。"
  },
  {
    name: "スノードロップ",
    image: "img/snowdrop.jpg",
    season: "winter",
    flowring: "2月～3月",
    inf: "当園で取り扱っているのはガランサス・エルウェシーです。"
  }
];

flowers.forEach(function(flower) {
  const list = document.getElementById(flower.season);
  const li = document.createElement("li");
  li.innerHTML = `
  <img src="${flower.image}" alt="${flower.name}">
  <div class="flower-info">
    <h4>${flower.name}</h4>
    <p>
      <strong>開花時期：</strong>
      ${flower.flowring}
    </p>
    <p>
      ${flower.inf}
    </p>
  </div>
  `;
  list.appendChild(li);
});