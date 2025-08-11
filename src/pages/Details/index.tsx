import { useBuscarProdutos } from '@services/product';
import React from 'react';

const Details: React.FC = () => {
  const { dataProdutos } = useBuscarProdutos({ refreshData: false });
  console.log('dataProdutos', dataProdutos);
  return <div />;
};

export default Details;
