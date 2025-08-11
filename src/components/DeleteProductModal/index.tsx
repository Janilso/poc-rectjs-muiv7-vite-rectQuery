import { Box, Button, Grid, Modal, Typography } from '@mui/material';
import type { DeleteProductModalProps } from './types';
import { styles } from './styles';

const EditProductModal: React.FC<DeleteProductModalProps> = ({
  open,
  onClose,
  onConfirm,
}) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={styles.contant}>
        <Typography id="modal-modal-title" variant="h6" component="h2">
          Gostaria de excluir o produto?
        </Typography>
        <Typography id="modal-modal-description" sx={styles.description}>
          Ao excluir, o produto sairá da lista
        </Typography>

        <Grid container sx={styles.actions}>
          <Button
            size="small"
            color="info"
            variant="outlined"
            onClick={onClose}
          >
            Cancelar
          </Button>
          <Button size="small" onClick={onConfirm}>
            Confirmar
          </Button>
        </Grid>
      </Box>
    </Modal>
  );
};

export default EditProductModal;
