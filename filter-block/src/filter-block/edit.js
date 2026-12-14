/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';
/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps, MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { Button, TextControl } from '@wordpress/components';
/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 * 
 */

export default function Edit({attributes, setAttributes}) {
	const { images = [] } = attributes;

	const updateItem = (index, key, value) => {
		const updated = [...images];
		updated[index] = {...updated[index], [key]: value };
		setAttributes({images:updated});
	};

	const removeItem = (index) => {
		setAttributes({images: images.filter((_,i) => i !== index) });
	};

	const addItem = () => {
		setAttributes({images: [...images, {url: '', alt: '', heading:'', category:''}] });
	};


	 return (
        <div { ...useBlockProps() }>
            { images.map((item, index) => (
                <div key={index} className='filter-item-editor'>
                    <MediaUploadCheck>
                        <MediaUpload
                            onSelect={(media) => {
   							 	const updated = [...images];
    							updated[index] = { ...updated[index], url: media.url, alt: media.alt };
    							setAttributes({ images: updated });
							}}
                            allowedTypes={['image']}
                            value={item.url}
                            render={({ open }) => (
                                <div onClick={open}>
                                    { item.url
                                        ? <img src={item.url} alt={item.alt} style={{ maxWidth: '150px' }} />
                                        : <Button variant="secondary">Välj bild</Button>
                                    }
                                </div>
                            )}
                        />
                    </MediaUploadCheck>
                    <TextControl
                        label="Rubrik"
                        value={item.heading}
                        onChange={(val) => updateItem(index, 'heading', val)}
                    />
                    <TextControl
                        label="Kategori"
                        value={item.category}
                        onChange={(val) => updateItem(index, 'category', val)}
                    />
                    <Button isDestructive onClick={() => removeItem(index)}>Ta bort</Button>
                </div>
            ))}
            <Button variant="primary" onClick={addItem}>Lägg till</Button>
        </div>
    );
}