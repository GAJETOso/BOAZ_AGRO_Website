import Reveal from "./Reveal";
import { ourProduce, platformProduce } from "../data/produce";
import { PLATFORM_URL } from "../data/legal";

export default function Produce() {
  return (
    <section id="produce">
      <div className="exports-inner">
        <Reveal className="produce-top">
          <div className="section-label">
            <span>Crops &amp; Animals</span>
          </div>
          <h2 className="section-title">
            What We <em>Grow</em> and Rear
          </h2>
          <p className="section-desc">
            From grains and cash crops to livestock and fish: what comes from our farms and supply network.
          </p>
        </Reveal>

        <Reveal className="commodities-grid" as="div">
          {ourProduce.map((g) => (
            <div className="commodity-card" key={g.name}>
              <span className="comm-icon" aria-hidden="true">{g.icon}</span>
              <h3 className="comm-name">{g.name}</h3>
              <ul className="produce-list">
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="commodity-card">
            <span className="comm-icon" aria-hidden="true">🌱</span>
            <h3 className="comm-name">Also on BoazConnect</h3>
            <ul className="produce-list">
              {platformProduce.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className="produce-link" href={PLATFORM_URL}>Trade on BoazConnect →</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
