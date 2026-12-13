import React from 'react'

const BlankData = ({ text }: { text?: string }) => {
    return (
        <span className="text-text-secondary text-wrap">
            {text ? `No ${text} provided.` : 'Not Provided.'}
        </span>
    )
}

export default BlankData