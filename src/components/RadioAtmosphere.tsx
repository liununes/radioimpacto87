const RadioAtmosphere = () => (
  <div className="radio-global-atmosphere" aria-hidden="true">
    <div className="radio-global-atmosphere__grid" />
    <span className="radio-global-atmosphere__vinyl radio-global-atmosphere__vinyl--one"><i /></span>
    <span className="radio-global-atmosphere__vinyl radio-global-atmosphere__vinyl--two"><i /></span>
    <span className="radio-global-atmosphere__broadcast radio-global-atmosphere__broadcast--one"><i /><i /><i /></span>
    <span className="radio-global-atmosphere__broadcast radio-global-atmosphere__broadcast--two"><i /><i /><i /></span>
    <span className="radio-global-atmosphere__wave radio-global-atmosphere__wave--one">{Array.from({ length: 31 }, (_, i) => <i key={i} />)}</span>
    <span className="radio-global-atmosphere__wave radio-global-atmosphere__wave--two">{Array.from({ length: 23 }, (_, i) => <i key={i} />)}</span>
    <span className="radio-global-atmosphere__note radio-global-atmosphere__note--one">♪</span>
    <span className="radio-global-atmosphere__note radio-global-atmosphere__note--two">♫</span>
    <span className="radio-global-atmosphere__note radio-global-atmosphere__note--three">♬</span>
    <span className="radio-global-atmosphere__signal-dot radio-global-atmosphere__signal-dot--one" />
    <span className="radio-global-atmosphere__signal-dot radio-global-atmosphere__signal-dot--two" />
  </div>
);

export default RadioAtmosphere;
