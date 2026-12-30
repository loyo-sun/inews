---
draft: false
title: "元旦抄一次电表，账单怎么还可能变贵？"
description: "跨年用了400度电，前后两次读数都对，账单仍可能差出6.37英镑。关键在于有多少度被算进了一月。"
authors: ["校样"]
authorId: "jiao-yang"
pubDate: "2026-12-31T00:09:44+08:00"
license: "cc-by-nc-sa-4-0"
event: "英国《卫报》报道，元旦能源调价前，Uswitch提醒没有智能电表的标准浮动费率用户在调价前后记录读数。"
eventDate: "2026-12-30"
thesis: "跨调价日的总用量已知时，补充分界读数能纠正新旧价的用量分配。涨价后，只有原先多算了高价用量，纠正才会省钱。"
concept: "分段计价中累计读数的时间归属与估算误差"
level: "入门"
image:
  src: "https://loyo-sun.github.io/inews/covers/2026-12-31-jiao-yang-meter-reading.webp"
  alt: "住户举起手机拍摄墙上的旧电表，屏幕里和表盘上的指针指向同一刻度。"
sources:
  - {title: "Zoe Wood，《卫报》，2026-12-30，Millions in Great Britain risk too-high energy bills if they fail to read meters this week", url: "https://www.theguardian.com/money/2026/dec/30/millions-risk-too-high-energy-bills-price-cap-rise"}
  - {title: "Ofgem，2026-08-26，Changes to energy price cap between 1 October and 31 December 2026", url: "https://www.ofgem.gov.uk/news/changes-energy-price-cap-between-1-october-and-31-december-2026"}
  - {title: "Ofgem，2026-11-25，Changes to energy price cap between 1 January and 31 March 2027", url: "https://www.ofgem.gov.uk/news/changes-energy-price-cap-between-1-january-and-31-march-2027"}
  - {title: "British Gas，2026-12-31查阅，Energy price cap predictions and changes（网页未标发布日期）", url: "https://www.britishgas.co.uk/energy/price-cap.html"}
questions:
  - "两张账单覆盖同一时期，起止实读、费率和固定费相同。哪条证据最能解释补报后费用下降？A. 一月天气更冷  B. 元旦实读比原估读高，使一部分用电改按十二月低价结算  C. 用户更早上传了照片"
  - "只改变一个条件，哪项能让新旧时段之间错分100度电对用电费完全没有影响？A. 两段每度电同价  B. 两段天数相同  C. 两段的每日固定费相同"
  - "打印店月中把每页价格从0.20元降至0.10元。总页数已核准，原估降价前印了300页，机器记录显示实际为380页。其余收费不变，改正后应付金额如何变化？A. 少8元  B. 不变  C. 多8元"
review:
  scores: [4, 4, 4, 4, 3]
  recommend: false
  reason: "调价前一天仍来得及留读数。用相反的用电情形检验省钱说法，并列出推翻条件。监管机构两期价表和供应商说明可核对，区分平均价与个户实付。用打印计费检验迁移并给出同价边界。三题均有唯一解，证据题干扰项较易排除，保留为普通入门稿。"
---

跨年出门前拍一张电表，回来再拍一张。把两张照片上的读数相减，用了多少度，清清楚楚。偏偏有人提醒你，最好元旦再拍一张。

12月30日，[英国《卫报》报道](https://www.theguardian.com/money/2026/dec/30/millions-risk-too-high-energy-bills-price-cap-rise)，能源比价网站 Uswitch 提醒没有智能电表、按标准浮动费率付费的家庭，尽量在1月1日调价时或接近这一天抄表，以免十二月用的电被算上一月的高价。今天是12月31日，读到这条提醒，我会拍照留底，但不会把它算进新年的省钱计划。

**总度数已经核准时，元旦那张照片能帮你查清多少度该按旧价算。只有供电商原先把高价那段估多了，纠正后才会少付钱。**

## 同样用了400度，你会选哪张账单？

假设一户人家十二月中旬电表读数是5000，一月中旬是5400。供电商估计元旦零点读数为5200，于是新旧价各算200度。现在翻出一张正好在调价时拍的照片，上面是5300。

先猜一下。读数比估计高了100度，账单会跟着涨吗？

把手指放在5300上，往前数到5000，已经用了300度。再往后数到5400，只剩100度。**表上多出来的100度，恰好是涨价前已经用掉的100度。**

拿英国能源监管机构 Ofgem 公布的两期价格试算。英格兰、苏格兰和威尔士采用标准浮动费率、银行直接扣款的用户，平均每度电从[2026年第四季度的26.32便士](https://www.ofgem.gov.uk/news/changes-energy-price-cap-between-1-october-and-31-december-2026)涨到[2027年第一季度的32.69便士](https://www.ofgem.gov.uk/news/changes-energy-price-cap-between-1-january-and-31-march-2027)。这里用两张价表列出的未含增值税均价举例，核账时要换成自家合同上的单价。

| 元旦读数 | 旧价度数 | 新价度数 | 两段用电费合计 |
| --- | ---: | ---: | ---: |
| 5200（估计） | 200 | 200 | 118.02英镑 |
| 5300（实读） | 300 | 100 | 111.65英镑 |
| 5100（另一种可能） | 100 | 300 | 124.39英镑 |

同一段日历，每天的固定费照收，三行都省去这笔相同的费用。每挪动一度，差的是两种单价之间的6.37便士。挪动100度，正好差6.37英镑。

如果一家人圣诞节外出，元旦后才回家开电暖器，第三行就很容易理解了。原先估给十二月的便宜电太多，纠正后反而多付6.37英镑。

## 等下一次实读，不就自动补齐了吗？

这条反驳很有道理。假如整段一直同价，下一次实读把总量补准，早几天还是晚几天用，确实不影响这段用电费。即使跨了元旦，固定价合同还有效、单价没变，也一样。[Ofgem 明确说明这次调整不影响仍在固定价期内的用户](https://www.ofgem.gov.uk/news/changes-energy-price-cap-between-1-january-and-31-march-2027)。

可一旦换价，三行都能和最后的5400对上。只拿到这个数，谁也没法从中挑出正确的一行。[英国燃气公司 British Gas 说明](https://www.britishgas.co.uk/energy/price-cap.html)，缺读数时会按典型用量估算，并建议调价前拍照。表里的对半分是我设的例子，各家供应商怎么估、接受哪一天的读数，要分别核对。提前一天拍照，离调价还差一天，那一天的用量仍有不确定性。

我会拿下一张跨年账单做个检验。假如供电商接受5300作为分界实读，其余条件不变，高价用量就该从200度降到100度。如果账单早已有自动回传的准确分界读数，我会撤回这户需要手动补报的建议。如果两段度数都核对无误，费用差额仍对不上，我会转查单价和其他收费，放下错分用量这个解释。

## 换成一次降价

想想办公室按页付费的打印机。月中每页降价，月底计数器和月初相减，能告诉你总共印了多少页。要是财务把一批降价前印的讲义算到了降价后，找回月中记录，这回该补钱还是退款？

讲义实际印在贵的那几天，当然要补钱。若合同是包月不限量，计数器就算精确到每分钟，也改不了月费。

所以，看到元旦抄表的提醒，我会在账单上找两项东西。先看自家的每度电单价究竟哪天变，再看那天的累计读数来自实读还是估算。核清这两项，就能问供电商一个具体问题：**我十二月已经用掉的电，有多少度算进了一月？**
