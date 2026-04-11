AUTHOR = 'Rene Heijnen'
SITENAME = 'reneheijnen.nl'
SITEURL = 'http://localhost:8000'
PATH = 'content'
OUTPUTPATH = 'output'
THEME = 'themes/minimal_stars'

MENU = [
    ('Home', '/'),
    ('Blogs', '/categories.html'),
    ('CV', '/cv.html'),
    ('Interests', '/interests.html'),
]

ARTICLE_SAVE_AS = 'blog/{slug}.html'
ARTICLE_URL = 'blog/{slug}.html'
