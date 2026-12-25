FROM python:3.13-alpine@sha256:8451adc2cf05f2fb0c76ef80e3a9f9b6866b1d20137f6d39e9dc955c41cb7f56
ARG VERSION=dev
ENV VERSION=$VERSION
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
WORKDIR /app
COPY bashboard/ bashboard/
COPY web/ web/
# System fixes newer than the base image. pip goes: nothing here uses it, and its bundled
# packages are what scanners complain about. The glob keeps this working when Dependabot
# bumps Python; the import checks fail the build if the cleanup ever matches nothing.
RUN apk upgrade --no-cache \
 && rm -rf /usr/local/lib/python3.*/site-packages/* /usr/local/lib/python3.*/ensurepip /usr/local/bin/pip* \
 && ! python -c 'import pip' 2>/dev/null && ! python -c 'import setuptools' 2>/dev/null \
 && mkdir /data && chown 65534:65534 /data
USER 65534:65534
EXPOSE 8080
CMD ["python", "bashboard/server.py"]
