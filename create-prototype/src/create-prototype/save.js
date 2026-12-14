/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps, RichText } from "@wordpress/block-editor";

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
	const { containers, heading, subheading } = attributes;

	return (
		<div {...useBlockProps.save()}>
			<div className="left-column">
				<RichText.Content tagName="h3" style={{ textAlign: 'center', width: '100%' }} value={subheading} />
				<RichText.Content tagName="h2" style={{ textAlign: 'center', width: '100%' }} value={heading} />
				<div className="label-controls">
				<label className="upload-label">
					<input type="file" accept="image/*" className="logo-upload" />
					Ladda upp logga
				</label>
				<span className="divider">eller</span>
				<input
					type="text"
					className="brand-name-input"
					placeholder="Skriv här"
				/>
			</div>
			<div className="container-options">
				{containers.map((c, i) => (
					<img
						key={c.id}
						src={c.url}
						alt={c.alt}
						className={`container-option${i === 0 ? " active" : ""}`}
						data-src={c.url}
					/>
				))}
			</div>
			</div>
			<div className="right-column">
				<div className="prototype-preview">
					<img
						src={containers[0]?.url || ""}
						alt=""
						className="active-container"
					/>
					<div className="label-overlay">
						<div className="brand-name-display">
							Ditt <span className="highlighted">varumärke</span>
						</div>
						<img
							className="logo-display"
							src=""
							alt=""
							style={{ display: "none" }}
						/>
						<div className="scented-candle">Doftljus</div>
					</div>
				</div>
			</div>
		</div>
	);
}
