var EXAMPLES=[
{id:"hello",title:"Hello Bot",tag:"your original format",desc:"The first example from Hazem: say hello, get hello back. Uses _ for space and K : code lines.",
abh:"link .prompt from MyPrompts/Good.prompt\n\nName = My Bot\nChar. = Mean\nVersion = 1.0.0\n\nUi:\n chatbox.color = black\n username : Hazem\n bg.c = blue\n",
pr:"1user.respond=\n    \"Hello\"\n    \"hi\"\n1ai.respond=\n    1 : 8-5-12-12-15_20-8-5-18-5! #hello there!\n\n2user.respond=\n    \"bye\"\n    \"goodbye\"\n2ai.respond=\n    1 : 19-5-5_25-15-21!\n    2 : 7-15-15-4-2-25-5!\n"},
{id:"readme",title:"README style bot",tag:"README syntax",desc:"Tokens, comma lists, a fallback reply and match settings.",
abh:"link .prompt from MyPrompts/Good.prompt\n\nname = Readme Bot\nchar = Friendly\nversion = 1.0.0\n\nui:\n  chatbox.color = black\n  bg.color = blue\n  username = Hazem\n  bot.label = Readme Bot\n\nbehavior:\n  typing.indicator = true\n  typing.speed = 40\n  startup.greeting = tok.1\n",
pr:"tok.1 = \"Hello\" -> 8-5-12-12-15\ntok.2 = \" there!\" -> 0-20-8-5-18-5-33\ntok.3 = \"I am fine\" -> 9-0-1-13-0-6-9-14-5\n\n1user.respond = \"Hello\", \"hi\", \"hey\"\n1ai.respond = tok.1 tok.2\n\n2user.respond = \"how are you\", \"how r u\"\n2ai.respond = tok.3\n\n3user.respond = \"bye\", \"goodbye\"\n3ai.respond = \"Goodbye!\"\n\n*ai.respond = \"I don't understand yet. Try saying 'hi'.\"\n\nmatch.case = insensitive\nmatch.strip = true\n"},
{id:"mean",title:"Mean Bot",tag:"personality",desc:"A grumpy bot. Anything it does not know gets a mean reply from the fallback.",
abh:"link .prompt from MyPrompts/Mean.prompt\n\nName = Grumpy\nChar. = Mean\nVersion = 1.0.0\n\nUi:\n chatbox.color = #1a0000\n username : Hazem\n bg.c = #550000\n",
pr:"1user.respond = \"hi\", \"hello\"\n1ai.respond = \"Oh. It's you.\"\n\n2user.respond = \"how are you\"\n2ai.respond = \"Why do you care?\"\n\n3user.respond = \"bye\"\n3ai.respond = \"Finally.\"\n\n*ai.respond = \"Boring. Say something better.\"\n\nmatch.strip = true\n"},
{id:"quiz",title:"Mini Quiz Bot",tag:"partial match",desc:"Uses match.partial so a phrase only has to appear inside what you type.",
abh:"link .prompt from MyPrompts/Quiz.prompt\n\nName = Quiz Bot\nChar. = Teacher\nVersion = 1.0.0\n\nUi:\n chatbox.color = black\n username : Hazem\n bg.c = green\n\nbehavior:\n  startup.greeting = \"Ask me about html, css or js.\"\n",
pr:"1user.respond = \"html\"\n1ai.respond = \"HTML is the structure of a web page.\"\n\n2user.respond = \"css\"\n2ai.respond = \"CSS is the style: colors, sizes, layout.\"\n\n3user.respond = \"js\", \"javascript\"\n3ai.respond = \"JavaScript makes the page do things.\"\n\n*ai.respond = \"Ask me about html, css or js.\"\n\nmatch.strip = true\nmatch.partial = true\n"}
];
