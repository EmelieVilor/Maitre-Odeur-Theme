/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps } from '@wordpress/block-editor';

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#save
 *
 * @return {Element} Element to render.
 */

export default function save({ attributes }) {
	const { images = [] } = attributes;
    const categories = ['Alla', ...new Set(images.map(i => i.category).filter(Boolean))];

	
    return (
        <div { ...useBlockProps.save() }>
            <div className="filter-buttons">
                { categories.map((cat) => (
                    <button key={cat} className="filter-btn" data-filter={cat === 'Alla' ? 'alla' : cat}>
                        {cat}
                    </button>
                ))}
            </div>
            <div className="filter-gallery">
                { images.map((item, index) => (
                    <div key={index} className="filter-item" data-category={item.category}>
						<div className='filter-item-img'>
                        <img src={item.url} alt={item.alt} />
						</div>
                        <h3>{item.heading}</h3>
                    </div>
                ))}
            </div>
        </div>
    );
}