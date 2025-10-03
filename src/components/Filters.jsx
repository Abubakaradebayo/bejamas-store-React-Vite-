export default function Filters() {
    return (
      <aside className="filters">
        <h3 className="h6">Category</h3>
        {['People','Premium','Pets','Food','Landmarks','Cities','Nature'].map((label) => (
          <label key={label} className="check">
            <input type="checkbox" defaultChecked={label === 'Landmarks'} /> <span>{label}</span>
          </label>
        ))}
  
        <h3 className="h6 mt24">Price range</h3>
        {['Lower than $20','$20 - $100','$100 - $200','More than $200'].map((label) => (
          <label key={label} className="check">
            <input type="checkbox" /> <span>{label}</span>
          </label>
        ))}
      </aside>
    );
  }  