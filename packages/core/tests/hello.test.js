import { describe, it, expect } from 'vitest'
import { hello } from '../src/hello.js'

describe('hello function', () => {
  it('should return "Hello, World!" by default', () => {
    expect(hello()).toBe('Hello, World!')
  })

  it('should return greeting with custom name', () => {
    expect(hello('Vitest')).toBe('Hello, Vitest!')
  })
})