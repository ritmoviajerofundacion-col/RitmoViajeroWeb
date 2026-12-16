import { Fragment } from 'react';
import Icon from '@/components/Icon';
import { PASOS } from '@/lib/pasos';

/** Cinta en movimiento con los pasos de trabajo. La segunda vuelta solo da continuidad a la animación. */
export default function Ticker() {
  return (
    <div className="cinta">
      <div className="cinta-pista">
        {[false, true].map((repetida) => (
          <div key={String(repetida)} className="cinta-vuelta" aria-hidden={repetida || undefined}>
            {PASOS.map(({ titulo, icon }) => (
              <Fragment key={titulo}>
                <span>{titulo}</span>
                <Icon name={icon} />
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
