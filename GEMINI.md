# Project Guide: TypeScript & Tailwind CSS

This guide outlines the steps to writing code using TypeScript and Tailwind CSS, ensuring the whole website is responsive for all devices.


### c. Configure your template paths

Open `tailwind.config.js` and add the paths to all of your template files. This tells Tailwind which files to scan for class names.

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",

    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

## 3. Building a Responsive UI

Tailwind CSS is a mobile-first framework. This means that unprefixed utilities (like `uppercase`) apply to all screen sizes, while prefixed utilities (like `md:uppercase`) only apply at the specified breakpoint and above.

### a. Use Breakpoint Prefixes

Tailwind includes a set of default breakpoints that are commonly used for responsive design.

-   `sm`: 640px
-   `md`: 768px
-   `lg`: 1024px
-   `xl`: 1280px
-   `2xl`: 1536px

You can apply classes conditionally for these breakpoints.

**Example:**

A simple responsive card component. It will be stacked on small screens and have a side-by-side layout on medium screens and larger.

```tsx
// In one of your page or component files, e.g., app/page.tsx

export default function ResponsiveCard() {
  return (
    <div className="p-4">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl">
        <div className="md:flex">
          <div className="md:shrink-0">
            {/* On medium screens and up, the image will not shrink */}
            <img
              className="h-48 w-full object-cover md:h-full md:w-48"
              src="/path/to/your/image.jpg"
              alt="An example image"
            />
          </div>
          <div className="p-8">
            <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
              Case study
            </div>
            <a href="#" className="block mt-1 text-lg leading-tight font-medium text-black hover:underline">
              Finding customers for your new business
            </a>
            <p className="mt-2 text-slate-500">
              Getting a new business off the ground is a lot of hard work. Here are some ideas for where to find your first customers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
```

### b. Flexbox and Grid

Use Flexbox and Grid utilities with responsive prefixes to create complex layouts that adapt to different screen sizes.

**Example: A responsive grid**

This will create a 1-column grid on small screens, a 2-column grid on medium screens, and a 4-column grid on large screens.

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
  <div className="bg-sky-500 p-4 rounded-lg">Item 1</div>
  <div className="bg-sky-500 p-4 rounded-lg">Item 2</div>
  <div className="bg-sky-500 p-4 rounded-lg">Item 3</div>
  <div className="bg-sky-500 p-4 rounded-lg">Item 4</div>
  {/* Add more items here */}
</div>
```

### c. Customizing Breakpoints

If you need to, you can customize the default breakpoints in your `tailwind.config.js` file.

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
      // You can add your own custom breakpoints
      '3xl': '1920px',
    },
    extend: {
      // ...
    },
  },
  // ...
}
```

By following these steps, you can set up a robust project with TypeScript for type safety and Tailwind CSS for creating beautiful, responsive user interfaces efficiently.
