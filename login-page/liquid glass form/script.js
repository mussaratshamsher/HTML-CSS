gsap.registerPlugin(Draggable);

Draggable.create(".liquid-glass", {
  type: "x,y",
  trigger: ".glass-drag-handle",
  bounds: "main" // Optional: This will contain the drag within the <main> element.
});