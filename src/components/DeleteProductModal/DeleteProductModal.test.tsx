import { describe, expect, it } from 'vitest';

import DeleteProductModal from '.';
import { render, screen } from '@tests/utils';

describe('<DeleteProductModal />', () => {
  it('renders correctly', () => {
    render(<DeleteProductModal open onClose={() => {}} />);
    expect(
      screen.getByText(/Gostaria de excluir o produto/i)
    ).toBeInTheDocument();
  });
});
