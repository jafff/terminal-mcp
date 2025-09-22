import antfu from '@antfu/eslint-config'
import wrap from '@seahax/eslint-plugin-wrap'

export default antfu({
  rules: {
    'no-console': 'off',
  },
  ...wrap.config({
    maxLength: 105,
    autoFix: true,
    tabWidth: 2,
    severity: 'warn',
  }),
})
