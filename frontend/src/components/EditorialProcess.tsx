import React from 'react';
import './EditorialProcess.css';

const EditorialProcess = () => {
  return (
    <section className="editorial-process">
      <div className="container">
        <div className="process-header">
          <h2>The Editorial Process</h2>
          <p>A rigorous, multi-stage methodology to ensure your narrative is academically sound and commercially compelling.</p>
        </div>

        <div className="process-steps">
          <div className="process-step">
            <div className="step-num">1</div>
            <h3>Clinical Onboarding</h3>
            <p>Deep-dive interviews to extract your unique medical philosophy, key achievements, and specific target demographics.</p>
          </div>

          <div className="process-step">
            <div className="step-num">2</div>
            <h3>Content Architecture</h3>
            <p>Drafting of core assets—biographies, institutional narratives, and foundational articles—with strict adherence to medical accuracy and brand tone.</p>
          </div>

          <div className="process-step">
            <div className="step-num">3</div>
            <h3>Strategic Amplification</h3>
            <p>Deployment across targeted platforms, integrating SEO optimization and active media pitching to maximize visibility.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EditorialProcess;
