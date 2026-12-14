/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from "@wordpress/i18n";
/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import {
	useBlockProps,
	MediaUpload,
	MediaUploadCheck,
	RichText,
} from "@wordpress/block-editor";
/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import "./editor.scss";

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */

import { Button } from "@wordpress/components";

export default function Edit({ attributes, setAttributes }) {
	const { containers, heading, subheading } = attributes;

	function addImages(images) {
		setAttributes({
			containers: images.map((img) => ({
				id: img.id,
				url: img.url,
				alt: img.alt || "",
			})),
		});
	}

	function removeImage(id) {
		setAttributes({ containers: containers.filter((c) => c.id !== id) });
	}

	return (
		<div {...useBlockProps()}>
			<div>
			<p>Produktvisualisering</p>
			<RichText
				tagName="h3"
				value={subheading}
				onChange={(val) => setAttributes({ subheading: val })}
				placeholder="Underrubrik..."
			/>
			<RichText
				tagName="h2"
				value={heading}
				onChange={(val) => setAttributes({ heading: val })}
				placeholder="Rubrik..."
			/>
			</div>

			<div className="editor-container-grid">
				{containers.map((c) => (
					<div key={c.id} className="editor-container-thumb">
						<img src={c.url} alt={c.alt} />
						<Button isDesctructive onClick={() => removeImage(c.id)}>
							Ta bort
						</Button>
					</div>
				))}
			</div>
			<MediaUploadCheck>
				<MediaUpload
					onSelect={addImages}
					allowedTypes={["image"]}
					multiple
					gallery
					value={containers.map((c) => c.id)}
					render={({ open }) => (
						<Button onClick={open} variant="primary">
							{containers.length ? "Ändra bilder" : "Add container images"}
						</Button>
					)}
				></MediaUpload>
			</MediaUploadCheck>
		</div>
	);
}
