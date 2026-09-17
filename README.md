# Hide and Seek — Steganography Suite

Final-year cybersecurity project on least-significant-bit image steganography. Three things in one app: the working tool, the project report, and the viva preparation material.

## Tool

Encodes a message into the least significant bits of a carrier image and decodes it back out. Payload boundaries are marked with a terminator sentinel (`$$H&S_END$$`) so the decoder knows where the message ends instead of reading to the end of the pixel data. All processing happens client-side.

## Report

The written project report, rendered in the app rather than shipped as a separate document — sections with data-flow diagrams at level 0 and level 1, a use-case diagram, a class diagram and a sequence diagram.

## Viva

Question-and-answer material for the project defence, kept alongside the code.

## Stack

React 19 · TypeScript · Vite

## Limitations

LSB embedding of this kind is detectable by statistical steganalysis — chi-square, RS and SPA attacks all target the bit-plane distribution the technique disturbs. It hides data from someone looking at the image, not from someone testing it.
