.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1741 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1741 demo
grafico:
	./bin/ara1741 grafico > assets/grafico.svg
serve:
	./bin/ara1741 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1741 grafico > /tmp/ara1741-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1741-grafico-check.svg
	./bin/ara1741 demo > /dev/null
	./bin/ara1741 analyze exemplo/rallies.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
