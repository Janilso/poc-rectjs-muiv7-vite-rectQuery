import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
} from '@mui/material';
import { styles } from './styles';
import type { ProductPros } from './type';

const Product: React.FC<ProductPros> = ({
  category,
  description,
  image,
  price,
  title,
  id,
  onDelete = () => {},
}) => {
  return (
    <Card sx={styles.root} elevation={0}>
      <CardMedia component="img" height="300" image={image} />
      <CardContent>
        <Typography
          gutterBottom
          sx={styles.title}
          variant="body1"
          component="div"
        >
          {title}
        </Typography>
        <Typography gutterBottom sx={styles.price} variant="body1">
          R$ {price},00
        </Typography>
        <Typography sx={styles.category} variant="body1">
          {category}
        </Typography>
        <Typography variant="body2" sx={styles.description}>
          {description}
        </Typography>
      </CardContent>
      <Box component="h1"></Box>
      <CardActions>
        <Button
          sx={styles.button}
          onClick={() => onDelete(id)}
          size="small"
          color="info"
          variant="outlined"
        >
          Deletar Produto
        </Button>
      </CardActions>
    </Card>
  );
};

export default Product;
