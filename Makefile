.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara2065 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara2065 demo
grafico:
	./bin/ara2065 grafico > assets/grafico.svg
serve:
	./bin/ara2065 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara2065 grafico > /tmp/ara2065-grafico-check.svg
	diff assets/grafico.svg /tmp/ara2065-grafico-check.svg
	./bin/ara2065 demo > /dev/null
	./bin/ara2065 assess exemplo/cenario.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
