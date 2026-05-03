export const TEST_CASES: Record<string, string> = {
	default: `@Book{sweig42,
  Author =	 { Stefa{n} Sweig },
  title =	 { The impossible book },
  publisher =	 { Dead Poet Society},
  year =	 1942,
  month =        mar
}
@article{steward03,
  author =	 {Martha Steward},
  title =	 {Cooking behind bars}, publisher = "Culinary Expert Series",
  year = {2003}
}
@Book{impossible,
  Author =	 { Stefan Sweig },
  title =	 { The impossible book },
  publisher =	 { Dead Poet Society},
  year =	 1942,
  month =        mar
}`,

	duplicates: `@article{smith2020,
  author = {John Smith},
  title = {A Study on AI},
  journal = {Nature},
  year = {2020},
  doi = {10.1234/test}
}
@article{smith2020dup,
  author = {John Smith},
  title = {A Study on AI},
  journal = {Science},
  year = {2020},
  doi = {10.1234/test}
}
@book{jones2019,
  author = {Mary Jones},
  title = {Machine Learning Basics},
  publisher = {Springer},
  year = {2019}
}
@book{jones2019b,
  author = {Mary Jones},
  title = {Machine Learning Basics},
  publisher = {Oxford},
  year = {2019}
}`,

	messy: `@Article{  smith2020 , author={John   Smith} ,title={A Study on AI} ,journal={Nature} ,YEAR={2020} }
@inproceedings(Jones2019,
author = {Mary Jones and Bob Wilson and Carol Davis and Dave Brown and Eve White},
title = {Deep Learning for Natural Language Processing},
booktitle = {Proceedings of ACL},
year = 2019,
month = {January},
abstract = {},
note = {},
keywords = {}
)
@misc{chen18,
AUTHOR={Wei Chen},
Title={{ADVANCED TOPICS IN COMPUTER SCIENCE}},
year=2018,
url={https://example.com/paper?id=abc def}
}`,

	emptyFields: `@article{paper1,
  author = {Alice Wang},
  title = {},
  journal = {IEEE},
  year = {2021},
  abstract = {},
  keywords = {},
  note = {}
}
@book{book1,
  author = {},
  title = {Empty Author Book},
  publisher = {},
  year = {2020}
}`,

	specialChars: `@article{m\\"uller2020,
  author = {M\\"uller, Hans and Sch\\"on, Maria},
  title = {{\"U}ber die Quantenmechanik},
  journal = {Zeitschrift f\\"ur Physik},
  year = {2020},
  doi = {10.1007/s002}
}
@article{zhang2019,
  author = {Zhang, Wei and Li, Na},
  title = {A Survey on \\textit{Reinforcement Learning}},
  journal = {J. Comp. Sci.},
  year = {2019},
  url = {https://example.com/search?q=hello world&lang=en}
}`,
};
