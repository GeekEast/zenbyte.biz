import type { DefaultTheme } from 'vitepress'

export function getSearchConfig(): DefaultTheme.Config['search'] {
  return {
    provider: 'local',
    options: {
      translations: {
        button: { buttonText: '搜索笔记', buttonAriaLabel: '搜索笔记' },
        modal: {
          displayDetails: '显示正文片段', resetButtonTitle: '清空搜索', backButtonTitle: '返回',
          noResultsText: '没有找到相关笔记',
          footer: {
            selectText: '打开', navigateText: '切换', closeText: '关闭',
            selectKeyAriaLabel: '回车', navigateUpKeyAriaLabel: '向上',
            navigateDownKeyAriaLabel: '向下', closeKeyAriaLabel: '退出',
          },
        },
      },
      miniSearch: {
        options: {
          // VitePress serializes this function for the browser. Keep it self-contained.
          tokenize: (text: string) =>
            text.match(/\p{Script=Han}|(?:(?!\p{Script=Han})[\p{L}\p{N}])+/gu) ?? [],
        },
        searchOptions: { combineWith: 'AND', fuzzy: false, prefix: true },
      },
    },
  }
}
