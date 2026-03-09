import { type FC, useState } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { setMinPrice, setMaxPrice } from '../../slice';
import styles from './Filters.module.scss';

const PriceFilter: FC = () => {
  const dispatch = useAppDispatch();
  const [minInput, setMinInput] = useState('');
  const [maxInput, setMaxInput] = useState('');

  return (
    <div className={styles.filters__group}>
      <label className={styles.filters__label}>Диапазон цен (₽)</label>
      <div className={styles.filters__priceRange}>
        <input
          type="number"
          className={styles.filters__input}
          placeholder="От"
          value={minInput}
          onChange={(e) => {
            const value = e.target.value;
            setMinInput(value);
            const numericValue = value === '' ? undefined : parseFloat(value);
            dispatch(
              setMinPrice(
                numericValue === undefined ? undefined : numericValue + 5000,
              ),
            );
          }}
        />
        <span className={styles.filters__separator}>—</span>
        <input
          type="number"
          className={styles.filters__input}
          placeholder="До"
          value={maxInput}
          onChange={(e) => {
            const value = e.target.value;
            setMaxInput(value);
            const numericValue = value === '' ? undefined : parseFloat(value);
            dispatch(
              setMaxPrice(
                numericValue === undefined ? undefined : numericValue + 5000,
              ),
            );
          }}
        />
      </div>
    </div>
  );
};

export default PriceFilter;
