import axios from "axios";

// Aşağıdaki Fonksiyonu değiştirmeyin.
async function ipAdresimiAl() {
  return await axios({
    method: "get",
    url: "https://apis.code2work.co/ipadresim",
  }).then(function (response) {
    return response.data;
  });
}

const ipAdresim = await ipAdresimiAl();
console.log(ipAdresim);

/*
  AMAÇ:
  - location_card.png dosyasındakine benzer dinamik bir card oluşturmak.
  - HTML ve CSS hazır, önce IP adresini, sonra bunu kullanarak diğer bilgileri alacağız.

	ADIM 1: IP kullanarak verileri almak
  getData fonskiyonunda axios kullanarak şu adrese GET sorgusu atacağız: https://apis.code2work.co/ipgeoapi/{ipAdresiniz}

  Fonksiyon gelen datayı geri dönmeli.

  Not: Request sonucu gelen datayı browserda network tabından inceleyin.
  İpucu: Network tabıından inceleyemezseniz GET isteklerini gönderdiğiniz URL'i direkt browserda açabildiğinizi unutmayın. 😉

  Bu fonksiyonda return ettiğiniz veri, Adım 2'de oluşturacağınız component'de argüman olarak kullanılıyor. Bu yüzden, veride hangi key-value çiftleri olduğunu inceleyin.
*/

async function getData() {
  const response = await axios.get(
      `https://apis.code2work.co/ipgeoapi/${ipAdresim}`
    );
  return response.data;
}

/*
	ADIM 2: Alınan veriyi sayfada gösterecek componentı oluşturmak
  getData ile aldığımız konum bazlı veriyi sayfada göstermek için cardOlustur fonskiyonu kullanılacak. DOM metodlarını ve özelliklerini kullanarak aşağıdaki yapıyı oluşturun ve dönün (return edin).

  Not: Ülke Bayrağını bu linkten alabilirsiniz:
  'https://flaglog.com/codes/standardized-rectangle-120px/{ülkeKodu}.png';

	<div class="card">
    <img src={ülke bayrağı url} />
    <div class="card-info">
      <h3 class="ip">{ip adresi}</h3>
      <p class="ulke">{ülke bilgisi (ülke kodu)}</p>
      <p>Enlem: {enlem} Boylam: {boylam}</p>
      <p>Şehir: {şehir}</p>
      <p>Saat dilimi: {saat dilimi}</p>
      <p>Para birimi: {para birimi}</p>
      <p>ISP: {isp}</p>
    </div>
  </div>
*/

function cardOlustur(ipBilgiObj) {
  const card = document.createElement("div");
  const bayrak = document.createElement("img");
  const cardInfo = document.createElement("div");
  const ip = document.createElement("h3");
  const ulke = document.createElement("p");
  const enlemBoylam = document.createElement("p");
  const sehir = document.createElement("p");
  const saatDilimi = document.createElement("p");
  const paraBirimi = document.createElement("p");
  const isp = document.createElement("p");
  const ulkeBayrak = `https://flaglog.com/codes/standardized-rectangle-120px/${ipBilgiObj.ülkeKodu}.png`;
  
  card.classList.add("card");
  bayrak.src = ulkeBayrak;
  cardInfo.classList.add("card-info");
  ip.classList.add("ip");
  ip.textContent = ipBilgiObj.sorgu;
  ulke.classList.add("ulke");
  ulke.textContent = `${ipBilgiObj.ülke} (${ipBilgiObj.ülkeKodu})`;
  enlemBoylam.textContent = `Enlem: ${ipBilgiObj.enlem} - Boylam: ${ipBilgiObj.boylam}`;
  sehir.textContent = `Şehir: ${ipBilgiObj.bölgeAdı}`;
  saatDilimi.textContent = `Saat dilimi: ${ipBilgiObj.saatdilimi}`;
  paraBirimi.textContent = `Para birimi: ${ipBilgiObj.parabirimi}`;
  isp.textContent = `ISP: ${ipBilgiObj.isp}`;
  cardInfo.appendChild(ip);
  cardInfo.appendChild(ulke);
  cardInfo.appendChild(enlemBoylam);
  cardInfo.appendChild(sehir);
  cardInfo.appendChild(saatDilimi);
  cardInfo.appendChild(paraBirimi);
  cardInfo.appendChild(isp);
  card.appendChild(bayrak);
  card.appendChild(cardInfo);
  return card;
}

// Buradan sonrasını değiştirmeyin, burası yazdığınız kodu sayfaya uyguluyor.
getData().then((response) => {
  const cardContent = cardOlustur(response);
  const container = document.querySelector(".container");
  container.appendChild(cardContent);
});
