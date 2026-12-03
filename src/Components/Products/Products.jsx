import React, { useState } from 'react' ;
import Style from './Products.module.css';

const Products =({responsive}) => {    
  const [data]= useState(responsive);
  const [values , setValues]=useState('');

return (
  <>
      <div className={Style.coverProducts}> 
        <div className={Style.restaurantProductsText}>
          <h2>Restaurant Products</h2>
        </div>

        <div className={Style.products}>      
          {values==='' ? <h5>Search for one of the foods on the list</h5> :
             data.map((product , index)=>product.type===values? 
            <div key={index} className={Style.productsContent}>
                <img src={product.image} width={270} alt={product.type}/>
                <h2>{product.tittle}</h2>
                <p>{product.type}</p>
                <span>{product.price}</span>
                <button>buy now</button>
                <button>product details</button>
            </div>: ''
           )
          }

        </div>

        <div className={Style.buttonsChooseFoods}>
          <h6>menu</h6>
          <h3 onClick={()=>setValues('pizza')}>pizza</h3>
          <h3 onClick={()=>setValues('fishes')}>fishes</h3>
          <h3 onClick={()=>setValues('chickens')}>chickens</h3>     
        </div>
      </div>
    </>
  );
}
export default Products
