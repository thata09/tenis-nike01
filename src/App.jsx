import { useState } from 'react'
import './App.css'
import TenisNike from './assets/tenis-nike.webp'
import TenisAir from './assets/tenis-nike-air.jpg'
import Nikebolsa from './assets/nike-bolsa.avif'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <main>
      <header></header>
      <section className="produtos">

        {/* Produto 1 */}
        <a href="#" className="link-card">
        <div className="card">
        <img src={TenisNike} alt="" className="img-prod"/>
          <h2>Tênis Nike Air Force 1' 07 Lx Paw Print Rosa</h2>
          <p className="desc">O Tênis Nike Air Force 1 '07 LX Paw Print Rosa é mais do que um simples calçado — é uma declaração ousada de estilo e paixão. </p>
          <p className="preco">R$ 1.999,99</p>
          <div className="avaliacao"><span> ★ ★ ★ ★ ★ </span>(772)</div>
          <div className="off">-10%</div>
        </div>
      </a>
        {/* Produto 2 */}
        <a href="#" className="link-card">
        <div className="card">
        <img src={TenisAir} alt="" className="img-prod"/>
          <h2>Tênis Nike Off-White x Air Max 90 'Black'</h2>
          <p className="desc">O Off-White x Air Max 90 'Black' oferece uma mistura única de materiais na parte superior, que combina uma base ripstop com sobreposições de nobuck e um para-lama de camurça.</p>
          <p className="preco">R$4.474,99</p>
          <div className="avaliacao"> <span>★ ★ ★ ☆ ☆</span>(320)</div>
          <div className="off">-5%</div>
        </div>
      </a>
        {/* Produto 3 */}
        <a href="#" className="link-card">
        <div className="card">
        <img src={Nikebolsa} alt="" className="img-prod"/>
          <h2>Mochila Nike Aura Unissex</h2>
          <p className="desc">Com capacidade de 24 litros, o bolso frontal com zíper é perfeito para itens menores, enquanto um bolso interno acomoda a maioria dos notebooks.</p>
          <p className="preco">R$522,49</p>
          <div className="avaliacao"> <span>★ ★ ★ ★ ☆</span>(454)</div>
          <div className="off">-15%</div>
        </div>
      </a>

      </section>
      <section className="destaque"></section>
      <footer></footer>
     </main>
    </>
  )
}

export default App
