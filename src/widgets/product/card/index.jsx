import { Image, Price, Title } from '../../../entities/product';

export const Card = ({ product }) => {
	return (
		<div className='flex flex-col gap-2'>
			<div className='relative'>
				<Image url={product.image.url} alt={product.image.alt} />
			</div>
			<Price price={product.price} discountPrice={product.discountPrice} />
			<Title>{product.title}</Title>
		</div>
	);
};
