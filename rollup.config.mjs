import typescript from '@rollup/plugin-typescript';
import commonjs from '@rollup/plugin-commonjs';
import nodeResolve from '@rollup/plugin-node-resolve';
import dts from 'rollup-plugin-dts';
import terser from '@rollup/plugin-terser';

export default [
  {
    input: 'src/main.ts',
    output: [
      {
        file: 'dist/esm/main.js',
        format: 'es',
      },
      {
        file: 'dist/cjs/main.js',
        format: 'cjs',
      },
      {
        file: 'dist/umd/main.js',
        format: 'umd',
        name: 'PomodoroTimer',
      }
    ],
    plugins: [
      typescript(),
      commonjs(),
      nodeResolve(),
    ],
  },
  {
    input: 'src/main.ts',
    output: [
      {
        file: 'dist/esm/main.min.js',
        format: 'es',
      },
      {
        file: 'dist/cjs/main.min.js',
        format: 'cjs',
        sourcemap: true,
      },
      {
        file: 'dist/umd/main.min.js',
        format: 'umd',
        name: 'PomodoroTimer',
      },
    ],
    plugins: [
      typescript(),
      terser({
      format: {
          comments: false,
        },
      }),
    ],
  },
  {
    input: 'src/main.ts',
    output: {
      file: 'dist/index.d.ts',
      format: 'es',
    },
    plugins: [dts()],
  }
];