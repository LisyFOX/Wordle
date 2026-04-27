import { type ChangeEvent } from 'react'


export type SelectProps<T> = {
  value : T  
  items : T[]
  onSelectionChange? : (value : T) => void
}


function Select<T extends string | number>({ value, items, onSelectionChange } : SelectProps<T>) {
  return (
    <div className="dropdown-wrapper">        
      <span className="dropdown-arrow">⮟</span>
      <select
        className="dropdown-select"
        value={value}
        onChange={(e : ChangeEvent<HTMLSelectElement>) => onSelectionChange && onSelectionChange(e.target.value as T)}
      >
        {items.map((item) => <option value={item}>{item}</option>)}
      </select>
    </div>
  )
}

export default Select