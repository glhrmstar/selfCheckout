import { CHECKOUT_URL, comparePlans, compareRows } from '../data/content';
import { useInView } from '../hooks/useInView';

export function CompareSection() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="comparar" className="n-sec compare" aria-labelledby="comparar-title" data-stack-panel>
      <div ref={ref} className={`compare__in reveal${inView ? ' reveal--visible' : ''}`}>
        <div className="n-head">
          <h2 id="comparar-title" className="n-h">
            Compare os planos
          </h2>
          <p className="n-sub">
            Contrate online, sem carência, e seus <br />
            colaboradores já podem usar hoje.
          </p>
        </div>
        <div className="compare__scroll" tabIndex={0} role="region" aria-labelledby="comparar-title">
          <table className="compare__table">
            <thead>
              <tr>
                <td className="compare__label" aria-hidden="true" />
                {comparePlans.map((plan) => (
                  <th key={plan.id} scope="col">
                    <span className="compare__plan">{plan.name}</span>
                    <a
                      className={`btn btn--sm ${plan.featured ? 'btn--primary' : 'btn--outline'}`}
                      href={CHECKOUT_URL}
                      aria-label={`Contratar ${plan.name}`}
                    >
                      Contratar
                    </a>
                  </th>
                ))}
                <td className="compare__spacer" aria-hidden="true" />
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className="compare__label">
                    {row.label}
                  </th>
                  {row.values.map((value, i) => (
                    <td key={comparePlans[i].id}>
                      {value === '-' ? (
                        <>
                          <span aria-hidden="true">-</span>
                          <span className="sr-only">Não incluso</span>
                        </>
                      ) : (
                        value
                      )}
                    </td>
                  ))}
                  <td className="compare__spacer" aria-hidden="true" />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
