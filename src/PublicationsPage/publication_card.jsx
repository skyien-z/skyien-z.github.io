import "./publications-page.css"

import { useState } from 'react';

export default function PublicationCard( {publication} ) {
    const [showAbstract, setShowAbstract] = useState(false);

    return (
        <div className="publication-card">
            <button 
                className="abstract-expansion-button"
                onClick={() => setShowAbstract(!showAbstract)}> 
                { showAbstract ? <>&and;<br/>&and;<br/>&and;</> : <>&or;<br/>&or;<br/>&or;</> }
            </button>
            <div className="publication-text-listing">
                <h3> {publication.title} </h3>
                <p><i>{publication.publication_venue}</i></p>
                <p>{publication.authors.join(', ')}</p>
                {
                    showAbstract ? 
                        <p className="abstract-paragraph">
                            <h3>Abstract: </h3>{publication.abstract}
                        </p> : <></>
                }
            </div>
            <a
                className="shooting-star-button"
                href={publication.pdf}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${publication.title} on arXiv`}
            >
                <span className="shooting-star-tail" aria-hidden="true">ᯓ</span>
                <span className="shooting-star-glyph" aria-hidden="true">✩</span>
            </a>
        </div>
    );
};
