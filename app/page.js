"use client";

import { useState } from "react";

export default function Home() {
  const [formNote, setFormNote] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const service = data.get("service");

    setFormNote(`${name}，已收到你的${service}预约信息，我们会尽快联系确认。`);
    form.reset();
  }

  return (
    <>
      <header className="topbar">
        <nav className="nav" aria-label="主导航">
          <a className="brand" href="#home" aria-label="泡泡爪宠物洗护首页">
            <span className="brand-mark" aria-hidden="true">
              爪
            </span>
            <span>泡泡爪宠物洗护</span>
          </a>
          <div className="nav-links">
            <a href="#services">服务</a>
            <a href="#process">流程</a>
            <a href="#plans">套餐</a>
            <a href="#contact">预约</a>
          </div>
          <a className="btn" href="#contact">
            立即预约
          </a>
        </nav>
      </header>

      <main id="home">
        <section className="hero" aria-label="泡泡爪宠物洗护">
          <div className="hero-inner">
            <span className="eyebrow">温和洗护 · 皮毛护理 · 接送到店</span>
            <h1>让每一次洗澡都像被好好拥抱</h1>
            <p className="lead">
              为猫咪和狗狗提供低应激洗护、造型修剪、皮毛养护和寄养前清洁。预约制到店，专属护理师全程陪伴。
            </p>
            <div className="hero-actions">
              <a className="btn" href="#contact">
                预约洗护
              </a>
              <a className="btn secondary" href="#services">
                查看服务
              </a>
            </div>
            <div className="quick-stats" aria-label="门店亮点">
              <div className="stat">
                <strong>12+</strong>
                <span>细分洗护项目</span>
              </div>
              <div className="stat">
                <strong>45min</strong>
                <span>单宠安静护理时段</span>
              </div>
              <div className="stat">
                <strong>4.9</strong>
                <span>顾客综合评分</span>
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="section-inner">
            <div className="section-head">
              <h2>按宠物状态定制洗护</h2>
              <p>从基础清洁到毛发修护，每个项目都会先做皮肤、毛结和情绪评估，再安排合适的护理节奏。</p>
            </div>
            <div className="services">
              <article className="service-card">
                <div className="icon" aria-hidden="true">
                  泡
                </div>
                <h3>基础香波洗护</h3>
                <p>温水冲洗、低敏香波、耳眼清洁、脚底毛和指甲护理，适合日常清洁。</p>
              </article>
              <article className="service-card">
                <div className="icon" aria-hidden="true">
                  剪
                </div>
                <h3>造型修剪</h3>
                <p>根据犬种、季节和生活习惯做轮廓修剪，兼顾清爽、好打理和可爱度。</p>
              </article>
              <article className="service-card">
                <div className="icon" aria-hidden="true">
                  护
                </div>
                <h3>皮毛养护</h3>
                <p>针对干燥、打结、换毛期和敏感皮肤，搭配护毛素、毛结梳理和保湿护理。</p>
              </article>
              <article className="service-card">
                <div className="icon" aria-hidden="true">
                  猫
                </div>
                <h3>猫咪低应激护理</h3>
                <p>独立安静时段、轻柔固定和快速吹干流程，减少陌生环境带来的紧张。</p>
              </article>
            </div>
          </div>
        </section>

        <section className="band" id="process">
          <div className="section-inner steps">
            <div>
              <div className="section-head">
                <h2>清楚、温柔、不赶时间</h2>
              </div>
              <div className="step-list">
                <div className="step">
                  <div className="step-number">1</div>
                  <div>
                    <h3>到店评估</h3>
                    <p>确认宠物性格、皮肤状态、毛结程度和护理禁忌。</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">2</div>
                  <div>
                    <h3>专属洗护</h3>
                    <p>使用适配毛质的产品，分区清洁，控制水温和吹风强度。</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">3</div>
                  <div>
                    <h3>护理反馈</h3>
                    <p>交付毛发、皮肤、耳道和指甲状态建议，方便回家继续照顾。</p>
                  </div>
                </div>
              </div>
            </div>
            <aside className="feature-panel">
              <h2>预约制护理师服务</h2>
              <p>减少等待和交叉干扰，让胆小、老年、幼宠也能有更稳定的洗护体验。</p>
            </aside>
          </div>
        </section>

        <section id="plans">
          <div className="section-inner">
            <div className="section-head">
              <h2>热门套餐</h2>
              <p>价格会根据体型、毛量和毛结情况微调，到店评估后再确认。</p>
            </div>
            <div className="plans">
              <article className="plan-card">
                <span className="tag">日常清洁</span>
                <h3>轻盈洗护</h3>
                <div className="price">
                  ¥88 <small>起</small>
                </div>
                <p>适合短毛犬猫和定期洗护宠物。</p>
                <ul>
                  <li>香波清洁</li>
                  <li>耳眼护理</li>
                  <li>指甲修剪</li>
                </ul>
                <a className="btn secondary" href="#contact">
                  选择套餐
                </a>
              </article>
              <article className="plan-card featured">
                <span className="tag">最多选择</span>
                <h3>精致全护</h3>
                <div className="price">
                  ¥168 <small>起</small>
                </div>
                <p>适合需要蓬松吹干和基础造型的宠物。</p>
                <ul>
                  <li>全套清洁</li>
                  <li>毛发护理</li>
                  <li>局部修剪</li>
                </ul>
                <a className="btn" href="#contact">
                  选择套餐
                </a>
              </article>
              <article className="plan-card">
                <span className="tag">进阶护理</span>
                <h3>皮毛修护</h3>
                <div className="price">
                  ¥228 <small>起</small>
                </div>
                <p>适合换毛期、毛结较多或皮肤偏敏感的宠物。</p>
                <ul>
                  <li>深层梳理</li>
                  <li>保湿护毛</li>
                  <li>护理建议</li>
                </ul>
                <a className="btn secondary" href="#contact">
                  选择套餐
                </a>
              </article>
            </div>
          </div>
        </section>

        <section className="band">
          <div className="section-inner">
            <div className="section-head">
              <h2>被放心托付的小细节</h2>
              <p>护理师会把宠物的舒适度放在速度前面，也会把每次护理结果认真反馈给家长。</p>
            </div>
            <div className="reviews">
              <article className="review-card">
                <div className="stars" aria-label="五星评分">
                  ★★★★★
                </div>
                <h3>“洗完蓬松又不刺鼻”</h3>
                <p>我家比熊容易皮肤痒，这里会先问清楚情况，洗后香味很轻，毛也很顺。</p>
              </article>
              <article className="review-card">
                <div className="stars" aria-label="五星评分">
                  ★★★★★
                </div>
                <h3>“猫咪没有被吓到”</h3>
                <p>预约了安静时段，护理师动作很稳，洗完还发了耳朵和指甲的照片。</p>
              </article>
              <article className="review-card">
                <div className="stars" aria-label="五星评分">
                  ★★★★★
                </div>
                <h3>“造型很自然”</h3>
                <p>没有剪得太夸张，保留了原本的可爱轮廓，回家之后也很好打理。</p>
              </article>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="section-inner">
            <div className="section-head">
              <h2>预约到店</h2>
              <p>留下宠物信息，我们会在营业时间内联系确认体型、毛量、护理项目和到店时间。</p>
            </div>
            <div className="contact-grid">
              <div className="contact-panel">
                <ul className="contact-list">
                  <li>
                    <strong>营业时间</strong>
                    <span>周一至周日 10:00 - 20:00</span>
                  </li>
                  <li>
                    <strong>门店地址</strong>
                    <span>宠爱路 88 号 阳光社区商业街 1 层</span>
                  </li>
                  <li>
                    <strong>联系电话</strong>
                    <span>021-8888-6620</span>
                  </li>
                </ul>
                <form className="form" onSubmit={handleSubmit}>
                  <label>
                    家长姓名
                    <input name="name" type="text" placeholder="请输入姓名" required />
                  </label>
                  <label>
                    联系电话
                    <input name="phone" type="tel" placeholder="请输入手机号" required />
                  </label>
                  <label>
                    宠物类型
                    <select name="pet" defaultValue="小型犬">
                      <option>小型犬</option>
                      <option>中大型犬</option>
                      <option>猫咪</option>
                      <option>其他宠物</option>
                    </select>
                  </label>
                  <label>
                    预约项目
                    <select name="service" defaultValue="基础香波洗护">
                      <option>基础香波洗护</option>
                      <option>精致全护</option>
                      <option>皮毛修护</option>
                      <option>造型修剪</option>
                    </select>
                  </label>
                  <label className="full">
                    备注
                    <textarea name="note" placeholder="例如：胆小、易打结、皮肤敏感、希望预约周末下午" />
                  </label>
                  <p className="form-note" aria-live="polite">
                    {formNote}
                  </p>
                  <button className="btn" type="submit">
                    提交预约
                  </button>
                </form>
              </div>
              <div className="map-card" aria-label="门店位置示意">
                <span className="map-road map-road-main" aria-hidden="true" />
                <span className="map-road map-road-cross" aria-hidden="true" />
                <span className="map-road map-road-park" aria-hidden="true" />
                <span className="paw-print paw-print-1" aria-hidden="true" />
                <span className="paw-print paw-print-2" aria-hidden="true" />
                <span className="paw-print paw-print-3" aria-hidden="true" />
                <span className="paw-print paw-print-4" aria-hidden="true" />
                <span className="map-label map-label-park">社区停车场</span>
                <span className="map-label map-label-shop">宠物友好街区</span>
                <span className="map-pin" aria-hidden="true" />
                <div className="map-copy">
                  <h3>泡泡爪宠物洗护 · 阳光社区店</h3>
                  <p>靠近社区停车场入口，接送车可临停。到店前 15 分钟电话确认即可。</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>© 2026 泡泡爪宠物洗护 · 温柔对待每一只毛孩子</footer>
    </>
  );
}
