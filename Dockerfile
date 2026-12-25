FROM python:3.15-alpine@sha256:13776e2caf0d34b5e76aedb7cec8682d4912b694e2cfda15ec7391124c1d211b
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
