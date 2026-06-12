export default function SpaceBackground() {
  const fireflies = Array.from({ length: 14 }, (_, index) => index)
  const motePresets = [
    ['8%', '12%', '9px', '10s', '0s'],
    ['18%', '72%', '6px', '13s', '1.4s'],
    ['28%', '34%', '11px', '12s', '3.2s'],
    ['36%', '88%', '7px', '15s', '0.8s'],
    ['48%', '18%', '8px', '11s', '4.1s'],
    ['56%', '62%', '12px', '14s', '2.2s'],
    ['68%', '42%', '7px', '12.5s', '5s'],
    ['78%', '82%', '10px', '16s', '1.1s'],
    ['88%', '24%', '6px', '13.5s', '3.8s'],
    ['14%', '46%', '8px', '11.5s', '6.2s'],
    ['24%', '8%', '7px', '12s', '5.8s'],
    ['38%', '54%', '10px', '14s', '6.4s'],
    ['62%', '76%', '8px', '11.8s', '4.7s'],
    ['92%', '12%', '9px', '15s', '7.2s'],
  ]
  const leafPresets = [
    ['16%', '18%', '18px', '9s', '0.4s', '-18deg'],
    ['26%', '82%', '14px', '12s', '2.1s', '22deg'],
    ['58%', '10%', '16px', '11s', '3.6s', '34deg'],
    ['72%', '70%', '20px', '13s', '1.2s', '-28deg'],
    ['84%', '38%', '13px', '10s', '4.8s', '12deg'],
    ['10%', '56%', '17px', '12.4s', '5.6s', '-38deg'],
    ['44%', '92%', '15px', '10.8s', '6.8s', '18deg'],
    ['90%', '76%', '18px', '14s', '7.4s', '-12deg'],
    ['6%', '8%', '14px', '13.2s', '8.2s', '28deg'],
    ['20%', '36%', '21px', '15s', '9.1s', '-22deg'],
    ['34%', '68%', '16px', '12.8s', '8.7s', '42deg'],
    ['50%', '28%', '19px', '14.4s', '10.2s', '-34deg'],
    ['64%', '96%', '13px', '11.6s', '9.8s', '16deg'],
    ['76%', '52%', '22px', '16s', '11s', '-18deg'],
    ['96%', '6%', '15px', '13.8s', '12.1s', '32deg'],
  ]
  const seasonalPresets = [
    ['10%', '28%', '18px', '8s', '0s'],
    ['18%', '64%', '12px', '10s', '1.5s'],
    ['30%', '12%', '15px', '9s', '2.8s'],
    ['42%', '78%', '20px', '11s', '0.9s'],
    ['54%', '36%', '13px', '8.5s', '3.4s'],
    ['66%', '88%', '16px', '10.5s', '2s'],
    ['78%', '20%', '19px', '12s', '4.1s'],
    ['88%', '58%', '14px', '9.5s', '1.1s'],
    ['8%', '86%', '16px', '10.8s', '5.3s'],
    ['36%', '46%', '22px', '12.2s', '6s'],
    ['62%', '6%', '15px', '9.2s', '7.1s'],
    ['94%', '90%', '18px', '11.6s', '4.6s'],
  ]

  return (
    <div className="space-background" aria-hidden="true">
      <div className="global-light-scene">
        <div className="sun-orb" />
        <div className="season-sweep season-sweep--one" />
        <div className="season-sweep season-sweep--two" />
        <div className="light-ambient" />
        <div className="light-ribbon light-ribbon--one" />
        <div className="light-ribbon light-ribbon--two" />
        {motePresets.map(([top, left, size, duration, delay], index) => (
          <span
            key={index}
            className="floating-mote"
            style={{
              '--mote-top': top,
              '--mote-left': left,
              '--mote-size': size,
              '--mote-duration': duration,
              '--mote-delay': delay,
            }}
          />
        ))}
        {leafPresets.map(([top, left, size, duration, delay, rotate], index) => (
          <span
            key={index}
            className="floating-leaf"
            style={{
              '--leaf-top': top,
              '--leaf-left': left,
              '--leaf-size': size,
              '--leaf-duration': duration,
              '--leaf-delay': delay,
              '--leaf-rotate': rotate,
            }}
          />
        ))}
        {seasonalPresets.map(([top, left, size, duration, delay], index) => (
          <span
            key={index}
            className="seasonal-particle"
            style={{
              '--seasonal-top': top,
              '--seasonal-left': left,
              '--seasonal-size': size,
              '--seasonal-duration': duration,
              '--seasonal-delay': delay,
            }}
          />
        ))}
      </div>
      <div className="night-moon" />
      <div className="night-canopy" />
      {fireflies.map((firefly) => (
        <span key={firefly} className="night-firefly" />
      ))}
    </div>
  )
}
