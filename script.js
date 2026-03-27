let filters = {
  Brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  Contrast: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },

  Saturation: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  HueRotation: {
    value: 0,
    min: 0,
    max: 360,
    unit: "deg",
  },
  Blur: {
    value: 0,
    min: 0,
    max: 20,
    unit: "px",
  },
  Grayscale: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  Sepia: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  Opacity: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  Invert: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
};

const imagecanvas = document.querySelector("#image-canvas");
const inputImage = document.querySelector("#imageinput");
const filterContainer = document.querySelector(".filters");
const canvasctx = imagecanvas.getContext("2d");
const placeholder = document.querySelector(".placeholder");
const resetbtn = document.querySelector("#reset-btn");
const downloadbtn = document.querySelector("#download-btn");
const presetContainer = document.querySelector(".presets");
let file = null;
let img = null;

function createFilter(name, unit = "%", value, min, max) {
  const div = document.createElement("div");
  div.classList.add("filter");
  const input = document.createElement("input");
  input.type = "range";
  input.min = min;
  input.max = max;
  input.value = value;
  input.id = name;
  const p = document.createElement("p");
  p.innerText = name;
  div.appendChild(p);
  div.appendChild(input);

  input.addEventListener("input", (event) => {
    filters[name].value = input.value;
    applyFilter();
    // console.log(name, filters[name]);
  });
  return div;
}

Object.keys(filters).forEach(function (key) {
  const filterElement = createFilter(
    key,
    filters[key].unit,
    filters[key].value,
    filters[key].min,
    filters[key].max,
  );
  filterContainer.appendChild(filterElement);
});

inputImage.addEventListener("change", (event) => {
  file = event.target.files[0];
  placeholder.style.display = "none";
  const image = new Image();
  image.src = URL.createObjectURL(file);
  imagecanvas.style.display = "block";
  image.onload = () => {
    img = image;
    imagecanvas.width = image.width;
    imagecanvas.height = image.height;
    canvasctx.drawImage(image, 0, 0);
  };
});

function applyFilter() {
  canvasctx.clearRect(0, 0, imagecanvas.width, imagecanvas.height);
  canvasctx.filter = `
  brightness(${filters.Brightness.value}${filters.Brightness.unit})
   contrast(${filters.Contrast.value}${filters.Contrast.unit})
  saturate(${filters.Saturation.value}${filters.Saturation.unit})
  hue-rotate(${filters.HueRotation.value}${filters.HueRotation.unit})
  blur(${filters.Blur.value}${filters.Blur.unit})
  grayscale(${filters.Grayscale.value}${filters.Grayscale.unit})
  sepia(${filters.Sepia.value}${filters.Sepia.unit})
   opacity(${1 - filters.Opacity.value / 100})
  invert(${filters.Invert.value}${filters.Invert.unit})`.trim();
  canvasctx.drawImage(img, 0, 0);
}

resetbtn.addEventListener("click", () => {
  filters = {
    Brightness: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },
    Contrast: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },

    Saturation: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },
    HueRotation: {
      value: 0,
      min: 0,
      max: 360,
      unit: "deg",
    },
    Blur: {
      value: 0,
      min: 0,
      max: 20,
      unit: "px",
    },
    Grayscale: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },
    Sepia: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },
    Opacity: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },
    Invert: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },
  };
 
  filterContainer.innerHTML = "";
  Object.keys(filters).forEach(function (key) {
    const filterElement = createFilter(
      key,
      filters[key].unit,
      filters[key].value,
      filters[key].min,
      filters[key].max,
    );
    filterContainer.appendChild(filterElement);
  });
   applyFilter();
});

downloadbtn.addEventListener("click",()=>{
  const link = document.createElement("a");
  link.download = "edited-image.png";
  link.href = imagecanvas.toDataURL();
  link.click();
});

const presets = {
  Normal: {
    Brightness: 100,
    Contrast: 100,
    Saturation: 100,
    HueRotation: 0,
    Blur: 0,
    Grayscale: 0,
    Sepia: 0,
    Opacity: 0,
    Invert: 0,
  },
  Cyberpunk: {
  Brightness: 110,
  Contrast: 140,
  Saturation: 150,
  HueRotation: 300,  // pink/purple tone
  Blur: 0,
  Grayscale: 0,
  Sepia: 0,
  Opacity: 0,
  Invert: 0,
},

Foggy: {
  Brightness: 120,
  Contrast: 60,
  Saturation: 70,
  HueRotation: 0,
  Blur: 3,
  Grayscale: 10,
  Sepia: 20,
  Opacity: 0,
  Invert: 0,
},

Cinematic: {
  Brightness: 105,
  Contrast: 130,
  Saturation: 110,
  HueRotation: 20,  // warm movie tone
  Blur: 0,
  Grayscale: 0,
  Sepia: 25,
  Opacity: 0,
  Invert: 0,
},

  Drama: {
    Brightness: 110,
    Contrast: 150,
    Saturation: 130,
    HueRotation: 0,
    Blur: 0,
    Grayscale: 0,
    Sepia: 10,
    Opacity: 0,
    Invert: 0,
  },

  Vintage: {
    Brightness: 95,
    Contrast: 80,
    Saturation: 70,
    HueRotation: 20,
    Blur: 0,
    Grayscale: 20,
    Sepia: 60,
    Opacity: 0,
    Invert: 0,
  },

  OldView: {
    Brightness: 90,
    Contrast: 70,
    Saturation: 50,
    HueRotation: 0,
    Blur: 1,
    Grayscale: 40,
    Sepia: 80,
    Opacity: 0,
    Invert: 0,
  },

  Cool: {
    Brightness: 100,
    Contrast: 110,
    Saturation: 120,
    HueRotation: 180,
    Blur: 0,
    Grayscale: 0,
    Sepia: 0,
    Opacity: 0,
    Invert: 0,
  },

  Warm: {
    Brightness: 105,
    Contrast: 110,
    Saturation: 120,
    HueRotation: 30,
    Blur: 0,
    Grayscale: 0,
    Sepia: 20,
    Opacity: 0,
    Invert: 0,
  },

  Fade: {
    Brightness: 110,
    Contrast: 70,
    Saturation: 80,
    HueRotation: 0,
    Blur: 0,
    Grayscale: 10,
    Sepia: 30,
    Opacity: 30,
    Invert: 0,
  },

   Blackwhite: {
    Brightness: 100,
    Contrast: 120,
    Saturation: 0,
    HueRotation: 0,
    Blur: 0,
    Grayscale: 100,
    Sepia: 0,
    Opacity: 0,
    Invert: 0,
  },

  InvertX: {
    Brightness: 100,
    Contrast: 100,
    Saturation: 100,
    HueRotation: 0,
    Blur: 0,
    Grayscale: 0,
    Sepia: 0,
    Opacity: 0,
    Invert: 100,
  },
};

Object.keys(presets).forEach(presetName =>{
  const presetbutton = document.createElement("button");
  presetbutton.classList.add("btn");
  presetbutton.innerText = presetName;
  presetContainer.appendChild(presetbutton);

  presetbutton.addEventListener("click",()=>{
    const preset = presets[presetName];
   
    Object.keys(preset).forEach(filtername =>{
      filters[filtername].value = preset[filtername] 
    });
    filterContainer.innerHTML =""
    Object.keys(filters).forEach(function (key) {
  const filterElement = createFilter(
    key,
    filters[key].unit,
    filters[key].value,
    filters[key].min,
    filters[key].max,
  );
  filterContainer.appendChild(filterElement);
}); 
    applyFilter();

    
  })

})
