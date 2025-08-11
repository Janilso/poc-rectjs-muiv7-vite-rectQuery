import { Button, Container, Grid } from '@mui/material';
import { useBuscarProdutos, useDeleteProduto } from '@services/product';
import React, { useState } from 'react';
import { styles } from './styles';
import Product from '@components/Product';
import EditProductModal from '@components/DeleteProductModal';
import { useNavigate } from 'react-router';
import { ROUTES_NAME } from 'routes/routesName';

const Home: React.FC = () => {
  const [openModal, setOpenModal] = useState(false);
  const [idProductDelete, setIdProductDelete] = useState<number>();
  const { dataProdutos } = useBuscarProdutos();
  const { mutateDeleteProduto } = useDeleteProduto();
  const navigation = useNavigate();

  const handleOnDelete = (id: number) => {
    setIdProductDelete(id);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const handleConfirmDelete = () => {
    if (idProductDelete) {
      mutateDeleteProduto({ id: idProductDelete, onSuccess: handleCloseModal });
    }
  };

  return (
    <Container maxWidth="xl">
      <Grid container spacing={2} sx={styles.root} columns={4}>
        {dataProdutos?.map((product) => {
          const { category, description, id, images, price, title } = product;
          return (
            <Product
              key={id}
              category={category?.name}
              description={description}
              price={price}
              title={title}
              image={images?.[0]}
              id={id}
              onDelete={handleOnDelete}
            />
          );
        })}
      </Grid>
      <Button onClick={() => navigation(ROUTES_NAME.DETALHES)}>
        Go to Details
      </Button>
      <EditProductModal
        open={openModal}
        onConfirm={handleConfirmDelete}
        onClose={handleCloseModal}
      />
    </Container>
  );
};

export default Home;
